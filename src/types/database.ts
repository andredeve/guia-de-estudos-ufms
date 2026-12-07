export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  key: OptionKey;
  text: string;
  explanation: string;
}

export interface ReviewChecklistItem {
  id: string;
  label: string;
}

export interface Discipline {
  id: string;
  slug: string;
  code: string;
  name: string;
  description: string | null;
  question_count: number;
  weight: number;
  max_points: number;
  is_high_weight: boolean;
  color_hex: string;
  icon_name: string;
  display_order: number;
}

export interface Topic {
  id: string;
  discipline_id: string;
  parent_topic_id: string | null;
  code: string;
  slug: string;
  title: string;
  description: string | null;
  importance_level: number;
  estimated_minutes: number;
  display_order: number;
}

export interface Summary {
  id: string;
  topic_id: string;
  title: string;
  content_markdown: string;
  keywords: string[];
  mind_map_markdown: string | null;
  review_checklist: ReviewChecklistItem[];
  reading_time_minutes: number;
  version: number;
  updated_at: string;
}

export interface Question {
  id: string;
  discipline_id: string;
  topic_id: string;
  question_usage: 'fixation' | 'exam' | 'both';
  difficulty: 'easy' | 'medium' | 'hard';
  source: string;
  year: number | null;
  statement: string;
  options: QuestionOption[];
  correct_option: OptionKey;
  general_commentary: string;
  legal_or_normative_ref: string | null;
  tags: string[];
  is_active: boolean;
}

export type StudyStatus = 'not_started' | 'in_progress' | 'reviewed' | 'mastered';

export interface UserProgress {
  id: string;
  user_id: string;
  topic_id: string;
  status: StudyStatus;
  is_read: boolean;
  review_count: number;
  confidence_level: number | null;
  checklist_state: Record<string, boolean>;
  personal_notes: string;
  last_reviewed_at: string | null;
  next_review_at: string | null;
  updated_at: string;
}

export type SimulationMode =
  | 'ufms_real'
  | 'high_weight'
  | 'topic_fixation'
  | 'error_notebook'
  | 'custom';

export interface SimulationDisciplineBreakdown {
  discipline_id: string;
  discipline_code: string;
  discipline_name: string;
  weight: number;
  total_questions: number;
  correct_count: number;
  wrong_count: number;
  unanswered_count: number;
  earned_points: number;
  max_points: number;
  accuracy_percentage: number;
}

export interface Simulation {
  id: string;
  user_id: string;
  title: string;
  mode: SimulationMode;
  status: 'in_progress' | 'completed' | 'abandoned';
  question_ids: string[];
  time_limit_seconds: number | null;
  time_spent_seconds: number;
  total_questions: number;
  correct_count: number;
  wrong_count: number;
  unanswered_count: number;
  weighted_score: number;
  max_weighted_score: number;
  accuracy_percentage: number;
  config: Record<string, unknown>;
  discipline_breakdown: SimulationDisciplineBreakdown[];
  started_at: string;
  completed_at: string | null;
}

export interface UserQuestionAttempt {
  id: string;
  user_id: string;
  question_id: string;
  simulation_id: string | null;
  context: 'fixation' | 'simulation' | 'error_review';
  selected_option: OptionKey | null;
  is_correct: boolean;
  time_spent_seconds: number;
  flagged_for_review: boolean;
  answered_at: string;
}

export type ErrorReason =
  | 'lacuna_teorica'
  | 'interpretacao'
  | 'desatencao'
  | 'pegadinha_banca'
  | 'chute';

export interface ErrorNotebookEntry {
  id: string;
  user_id: string;
  question_id: string;
  status: 'active' | 'resolved';
  times_wrong: number;
  streak_correct: number;
  last_wrong_option: OptionKey | null;
  error_reason: ErrorReason | null;
  reflection_note: string;
  interval_days: number;
  last_error_at: string;
  last_reviewed_at: string | null;
  next_review_at: string;
  question?: Question;
}

export interface DisciplinePerformance {
  discipline_id: string;
  code: string;
  slug: string;
  name: string;
  question_count: number;
  weight: number;
  max_points: number;
  is_high_weight: boolean;
  color_hex: string;
  display_order: number;
  total_topics: number;
  studied_topics: number;
  total_attempts: number;
  correct_attempts: number;
  unique_questions_answered: number;
  accuracy_percentage: number;
  projected_points: number;
  last_activity_at: string | null;
}

export interface TopicPerformance {
  topic_id: string;
  topic_code: string;
  topic_title: string;
  importance_level: number;
  discipline_id: string;
  discipline_name: string;
  discipline_weight: number;
  study_status: StudyStatus;
  is_read: boolean;
  total_attempts: number;
  correct_attempts: number;
  accuracy_percentage: number | null;
  active_errors_count: number;
  performance_alert: 'critical' | 'attention' | 'not_practiced_high_weight' | 'healthy';
}
