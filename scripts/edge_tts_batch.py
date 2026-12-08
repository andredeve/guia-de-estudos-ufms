#!/usr/bin/env python3
"""
Gerador gratuito de áudio neural PT-BR (Microsoft Edge TTS) e MP4 opcional
para as 87 videoaulas do Edital UFMS 2026 (Cargo 503).

Dependência obrigatória (gratuita, sem chave de API):
    pip install edge-tts

Dependências opcionais (apenas se usar --render-mp4):
    pip install pillow
    ffmpeg instalado no PATH (ex.: winget install Gyan.FFmpeg)
"""

import argparse
import asyncio
import datetime
import json
import os
import shutil
import subprocess
import sys
import textwrap
from pathlib import Path

try:
    import edge_tts
except ImportError:
    print(
        "[ERRO] Biblioteca 'edge-tts' não encontrada.\n"
        "Instale gratuitamente com:\n"
        "    pip install edge-tts",
        file=sys.stderr,
    )
    sys.exit(1)


async def synthesize_slide(
    text: str, out_path: Path, voice: str, rate: str, force: bool
) -> None:
    if not force and out_path.exists() and out_path.stat().st_size > 512:
        return
    out_path.parent.mkdir(parents=True, exist_ok=True)
    communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
    await communicate.save(str(out_path))


def render_lesson_mp4(deck: dict, audio_paths: list[Path], mp4_out: Path) -> bool:
    """Renderiza slides 1280x720 + áudio neural em MP4 usando Pillow + FFmpeg."""
    if not shutil.which("ffmpeg"):
        print(
            "[AVISO] 'ffmpeg' não encontrado no PATH. Pulando renderização MP4.\n"
            "Instale com: winget install Gyan.FFmpeg"
        )
        return False

    try:
        from PIL import Image, ImageDraw, ImageFont
    except ImportError:
        print(
            "[AVISO] Biblioteca 'pillow' não instalada. Pulando renderização MP4.\n"
            "Instale com: pip install pillow"
        )
        return False

    mp4_out.parent.mkdir(parents=True, exist_ok=True)
    tmp_dir = mp4_out.parent / f".tmp_{deck['itemId']}"
    tmp_dir.mkdir(parents=True, exist_ok=True)

    def load_font(size: int, bold: bool = False):
        candidates = (
            ["arialbd.ttf", "DejaVuSans-Bold.ttf", "SegoeUIBold.ttf"]
            if bold
            else ["arial.ttf", "DejaVuSans.ttf", "segoeui.ttf"]
        )
        for name in candidates:
            try:
                return ImageFont.truetype(name, size)
            except OSError:
                continue
        return ImageFont.load_default()

    font_badge = load_font(22, bold=True)
    font_title = load_font(42, bold=True)
    font_body = load_font(26, bold=False)
    font_small = load_font(20, bold=False)

    accent = deck.get("disciplineColorHex", "#2563EB")
    segment_files: list[Path] = []

    try:
        for idx, (slide, audio_path) in enumerate(zip(deck["slides"], audio_paths)):
            img = Image.new("RGB", (1280, 720), "#0B1120")
            draw = ImageDraw.Draw(img)

            # Barra superior colorida da disciplina
            draw.rectangle([(0, 0), (1280, 12)], fill=accent)

            # Cabeçalho do slide
            header_text = f"{deck['disciplineCode']} • Peso {deck['weight']}   |   {slide['badge']}   |   Cena {idx + 1}/{len(deck['slides'])}"
            draw.text((64, 42), header_text, fill="#93C5FD", font=font_badge)

            # Título do slide
            y = 96
            for line in textwrap.wrap(slide.get("title", ""), width=46)[:3]:
                draw.text((64, y), line, fill="#FFFFFF", font=font_title)
                y += 52

            y += 18
            # Corpo resumido (bullets, traps, parágrafo ou questão)
            lines_to_draw: list[str] = []
            if slide.get("leadParagraph"):
                lines_to_draw.extend(textwrap.wrap(slide["leadParagraph"], width=78)[:3])
                lines_to_draw.append("")

            if slide.get("bullets"):
                for b in slide["bullets"][:5]:
                    prefix = f"• {b['lead']}: " if b.get("lead") else "• "
                    lines_to_draw.extend(textwrap.wrap(prefix + b.get("text", ""), width=78)[:2])
            elif slide.get("traps"):
                for t in slide["traps"][:4]:
                    lines_to_draw.extend(textwrap.wrap(f"! {t}", width=78)[:2])
            elif slide.get("mindMapBranches"):
                for br in slide["mindMapBranches"][:4]:
                    children = ", ".join(br.get("children", [])[:3])
                    txt = f"▸ {br['title']}: {children}" if children else f"▸ {br['title']}"
                    lines_to_draw.extend(textwrap.wrap(txt, width=78)[:2])
            elif slide.get("questionPreview"):
                qp = slide["questionPreview"]
                lines_to_draw.extend(textwrap.wrap(qp.get("statement", ""), width=78)[:4])
                lines_to_draw.append(f"Gabarito: {qp.get('correctOption', '')}")
                lines_to_draw.extend(textwrap.wrap(qp.get("explanation", ""), width=78)[:3])
            elif slide.get("table"):
                tbl = slide["table"]
                lines_to_draw.append(" | ".join(tbl.get("headers", [])))
                for row in tbl.get("rows", [])[:5]:
                    lines_to_draw.extend(textwrap.wrap(" | ".join(row), width=78)[:1])

            for line in lines_to_draw[:12]:
                if y > 635:
                    break
                draw.text((64, y), line, fill="#E2E8F0", font=font_body)
                y += 34

            draw.text(
                (64, 668),
                f"TAE UFMS 2026 — Cargo 503 • {deck['title']}",
                fill="#64748B",
                font=font_small,
            )

            img_path = tmp_dir / f"slide-{idx + 1:02d}.png"
            seg_path = tmp_dir / f"seg-{idx + 1:02d}.mp4"
            img.save(img_path)

            subprocess.run(
                [
                    "ffmpeg",
                    "-y",
                    "-loop",
                    "1",
                    "-i",
                    str(img_path),
                    "-i",
                    str(audio_path),
                    "-c:v",
                    "libx264",
                    "-tune",
                    "stillimage",
                    "-c:a",
                    "aac",
                    "-b:a",
                    "128k",
                    "-pix_fmt",
                    "yuv420p",
                    "-shortest",
                    str(seg_path),
                ],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            )
            segment_files.append(seg_path)

        concat_list = tmp_dir / "concat.txt"
        with concat_list.open("w", encoding="utf-8") as f:
            for seg in segment_files:
                safe = str(seg.resolve()).replace("\\", "/").replace("'", "'\\''")
                f.write(f"file '{safe}'\n")

        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-f",
                "concat",
                "-safe",
                "0",
                "-i",
                str(concat_list),
                "-c",
                "copy",
                str(mp4_out),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        return True
    finally:
        shutil.rmtree(tmp_dir, ignore_errors=True)


async def process_lessons(args: argparse.Namespace) -> None:
    input_dir = Path(args.input_dir)
    audio_dir = Path(args.audio_dir)
    mp4_dir = Path(args.mp4_dir)
    manifest_path = Path(args.manifest)

    manifest: dict = {}
    if manifest_path.exists():
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except json.JSONDecodeError:
            manifest = {}

    item_ids = [x.strip() for x in args.items.split(",") if x.strip()]
    sem = asyncio.Semaphore(3)

    async def limited_tts(text: str, out_path: Path):
        async with sem:
            await synthesize_slide(text, out_path, args.voice, args.rate, args.force)

    for idx_item, item_id in enumerate(item_ids, start=1):
        json_file = input_dir / f"{item_id}.json"
        if not json_file.exists():
            continue

        deck = json.loads(json_file.read_text(encoding="utf-8"))
        slides = deck.get("slides", [])
        item_audio_dir = audio_dir / item_id
        audio_paths: list[Path] = []
        audio_urls: list[str] = []

        tasks = []
        for s_idx, slide in enumerate(slides, start=1):
            filename = f"slide-{s_idx:02d}.mp3"
            out_mp3 = item_audio_dir / filename
            audio_paths.append(out_mp3)
            audio_urls.append(f"/videoaulas/audio/{item_id}/{filename}")
            tasks.append(limited_tts(slide["narration"], out_mp3))

        print(
            f"[{idx_item}/{len(item_ids)}] {item_id} — {deck['title']} ({len(slides)} cenas)..."
        )
        await asyncio.gather(*tasks)

        entry = manifest.get(item_id, {})
        entry["audioSlides"] = audio_urls
        entry["voice"] = args.voice
        entry["generatedAt"] = datetime.datetime.now(datetime.timezone.utc).isoformat()

        if args.render_mp4:
            mp4_out = mp4_dir / f"{item_id}.mp4"
            if render_lesson_mp4(deck, audio_paths, mp4_out):
                entry["mp4Url"] = f"/videoaulas/mp4/{item_id}.mp4"
                print(f"    -> MP4 renderizado em public/videoaulas/mp4/{item_id}.mp4")

        manifest[item_id] = entry
        manifest_path.parent.mkdir(parents=True, exist_ok=True)
        manifest_path.write_text(
            json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
        )

    print(
        f"\n[OK] Manifesto atualizado em {manifest_path} ({len(manifest)} aulas registradas)."
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Edge TTS batch para Videoaulas IA UFMS")
    parser.add_argument("--input-dir", required=True)
    parser.add_argument("--audio-dir", required=True)
    parser.add_argument("--mp4-dir", required=True)
    parser.add_argument("--manifest", required=True)
    parser.add_argument("--items", required=True)
    parser.add_argument("--voice", default="pt-BR-AntonioNeural")
    parser.add_argument("--rate", default="+5%")
    parser.add_argument("--render-mp4", action="store_true")
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()

    asyncio.run(process_lessons(args))


if __name__ == "__main__":
    main()
