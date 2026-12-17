import type { ReactNode } from 'react';
import type { EditalDisciplineCode } from '../data/ufmsEditalChecklist';

export interface StudyVisualDiagram {
  /** Identificador único do esquema visual */
  id: string;
  /** IDs dos itens do Checklist do Edital (ex.: ['esp-06-1']) que utilizam esta ilustração */
  itemIds: string[];
  /** Palavras-chave opcionais para vincular também tópicos legados da Ementa no Supabase */
  topicMatchKeywords?: string[];
  /** Disciplina principal (usada nos tooltips de siglas das legendas) */
  discipline: EditalDisciplineCode;
  /** Selo curto de categoria visual (ex.: "Notação Oficial", "Fluxograma", "Diagrama UML") */
  badge: string;
  /** Título exibido no cabeçalho do cartão */
  title: string;
  /** Descrição breve do que o desenho representa */
  subtitle: string;
  /** Dica de ouro de prova (FAPEC/UFMS) abaixo da imagem */
  takeaway: string;
  /** Renderiza o desenho vetorial SVG responsivo em alta definição */
  renderSvg: () => ReactNode;
}
