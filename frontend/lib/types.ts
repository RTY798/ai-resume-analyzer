export type SkillStatus = "matched" | "missing" | "partial";
export type Importance = "required" | "preferred";
export type SuggestionCategory = "content" | "format" | "keyword" | "experience";
export type SuggestionPriority = "high" | "medium" | "low";
export type QuestionCategory =
  | "technical"
  | "behavioral"
  | "project_deep_dive"
  | "resume_spot";

export interface SkillItem {
  name: string;
  status: SkillStatus;
  importance: Importance;
  evidence: string | null;
}

export interface Suggestion {
  category: SuggestionCategory;
  text: string;
  priority: SuggestionPriority;
}

export interface InterviewQuestion {
  question: string;
  category: QuestionCategory;
  rationale: string;
}

export interface AnalysisResponse {
  analysis_id: string;
  match_score: number;
  summary: string;
  skills_match: SkillItem[];
  skills_gap: SkillItem[];
  suggestions: Suggestion[];
  interview_questions: InterviewQuestion[];
  resume_text_preview: string;
  jd_text_preview: string;
}

export interface ApiError {
  detail: string;
  error_code: string;
}
