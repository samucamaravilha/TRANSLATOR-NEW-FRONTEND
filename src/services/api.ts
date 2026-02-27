import type { TranslationResponse, ProgressEvent } from "../types";

const API_URL = import.meta.env.VITE_API_URL;

export async function uploadScreenplay(
  file: File
): Promise<TranslationResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/translate`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Erro ao enviar o roteiro.");
  }

  return response.json();
}

export function subscribeToProgress(
  sessionId: string,
  onEvent: (event: ProgressEvent) => void,
  onError: (error: Event) => void
): EventSource {
  const eventSource = new EventSource(
    `${API_URL}/progress/${sessionId}`
  );

  eventSource.onmessage = (e) => {
    const data: ProgressEvent = JSON.parse(e.data);
    onEvent(data);
  };

  eventSource.onerror = (e) => {
    onError(e);
    eventSource.close();
  };

  return eventSource;
}

export function getDownloadUrl(
  sessionId: string,
  format: "fountain" | "pdf"
): string {
  return `${API_URL}/download/${sessionId}/${format}`;
}