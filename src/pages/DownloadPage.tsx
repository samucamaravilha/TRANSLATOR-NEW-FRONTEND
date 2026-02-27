import { useState } from "react";
import { getDownloadUrl } from "../services/api";
import type { OutputFormat } from "../types";

interface DownloadPageProps {
  sessionId: string;
  onReset: () => void;
}

export default function DownloadPage({ sessionId, onReset }: DownloadPageProps) {
  const [downloading, setDownloading] = useState<OutputFormat | null>(null);

  async function handleDownload(format: OutputFormat) {
    setDownloading(format);
    try {
      const url = getDownloadUrl(sessionId, format);
      const response = await fetch(url);
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `roteiro_traduzido.${format}`;
      link.click();
      URL.revokeObjectURL(link.href);
    } finally {
      setDownloading(null);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-lg p-8">

        {/* Ícone de sucesso */}
        <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Tradução Concluída!
        </h1>
        <p className="text-gray-500 text-sm text-center mb-8">
          Escolha o formato para baixar o roteiro traduzido.
        </p>

        {/* Botões de download */}
        <div className="space-y-3 mb-6">
          <button
            onClick={() => handleDownload("pdf")}
            disabled={downloading !== null}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {downloading === "pdf" ? (
              "Baixando..."
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                </svg>
                Baixar PDF
              </>
            )}
          </button>

          <button
            onClick={() => handleDownload("fountain")}
            disabled={downloading !== null}
            className="w-full bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:cursor-not-allowed text-gray-700 font-medium py-3 rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {downloading === "fountain" ? (
              "Baixando..."
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                </svg>
                Baixar Fountain
              </>
            )}
          </button>
        </div>

        {/* Botão de recomeçar */}
        <button
          onClick={onReset}
          className="w-full text-gray-400 hover:text-gray-600 text-sm py-2 transition-colors duration-200"
        >
          Traduzir outro roteiro
        </button>
      </div>
    </div>
  );
}