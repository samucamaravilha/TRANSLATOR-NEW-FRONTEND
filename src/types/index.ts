export type Stage =
  | "parsing"
  | "translating"
  | "formatting"
  | "generating_output"
  | "done"
  | "error";

export interface ProgressEvent {
  stage: Stage;
  progress: number;
  message: string;
}

export interface TranslationResponse {
  session_id: string;
  status: string;
  message: string;
}

export type OutputFormat = "fountain" | "pdf";