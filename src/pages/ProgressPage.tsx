import { useEffect, useState } from "react";
import { subscribeToProgress } from "../services/api";
import ProgressBar from "../components/ProgressBar";
import type { Stage } from "../types";

interface ProgressPageProps {
  sessionId: string;
  onComplete: () => void;
  onError: (message: string) => void;
}

const stageLabels: Record<Stage, string> = {
  parsing: "Analisando o roteiro...",
  translating: "Traduzindo para português brasileiro...",
  formatting: "Reconstruindo o roteiro em Fountain...",
  generating_output: "Gerando arquivos de saída...",
  done: "Tradução concluída!",
  error: "Erro durante a tradução.",
};

const stageProgress: Record<Stage, number> = {
  parsing: 10,
  translating: 40,
  formatting: 70,
  generating_output: 85,
  done: 100,
  error: 0,
};

export default function ProgressPage({
  sessionId,
  onComplete,
  onError,
}: ProgressPageProps) {
  const [stage, setStage] = useState<Stage>("parsing");
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("Iniciando...");

  useEffect(() => {
    const eventSource = subscribeToProgress(
      sessionId,
      (event) => {
        setStage(event.stage);
        setProgress(event.progress);
        setMessage(stageLabels[event.stage] || event.message);

        if (event.stage === "done") {
          eventSource.close();
          onComplete();
        }

        if (event.stage === "error") {
          eventSource.close();
          onError(event.message);
        }
      },
      () => {
        onError("Erro de conexão com o servidor.");
      }
    );

    return () => {
      eventSource.close();
    };
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-lg p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Traduzindo Roteiro
        </h1>
        <p className="text-gray-500 text-sm mb-8">
          Esse processo pode levar alguns minutos dependendo do tamanho do roteiro.
        </p>

        <ProgressBar progress={progress} message={message} />

        {/* Estágios */}
        <div className="mt-8 space-y-3">
          {(["parsing", "translating", "formatting", "generating_output", "done"] as Stage[]).map(
            (s) => {
              const isCompleted = stageProgress[s] < stageProgress[stage] || stage === "done";
              const isCurrent = s === stage;

              return (
                <div key={s} className="flex items-center gap-3">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0
                      ${isCompleted ? "bg-blue-600" : isCurrent ? "bg-blue-200 animate-pulse" : "bg-gray-200"}
                    `}
                  >
                    {isCompleted && (
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span
                    className={`text-sm ${isCurrent ? "text-blue-600 font-medium" : isCompleted ? "text-gray-400 line-through" : "text-gray-400"}`}
                  >
                    {stageLabels[s]}
                  </span>
                </div>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}