import { useState } from "react";
import UploadPage from "./pages/UploadPage";
import ProgressPage from "./pages/ProgressPage";
import DownloadPage from "./pages/DownloadPage";

type AppStage = "upload" | "progress" | "download" | "error";

export default function App() {
  const [stage, setStage] = useState<AppStage>("upload");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleUploadSuccess(id: string) {
    setSessionId(id);
    setStage("progress");
  }

  function handleComplete() {
    setStage("download");
  }

  function handleError(message: string) {
    setErrorMessage(message);
    setStage("error");
  }

  function handleReset() {
    setSessionId(null);
    setErrorMessage(null);
    setStage("upload");
  }

  if (stage === "upload") {
    return <UploadPage onUploadSuccess={handleUploadSuccess} />;
  }

  if (stage === "progress" && sessionId) {
    return (
      <ProgressPage
        sessionId={sessionId}
        onComplete={handleComplete}
        onError={handleError}
      />
    );
  }

  if (stage === "download" && sessionId) {
    return <DownloadPage sessionId={sessionId} onReset={handleReset} />;
  }

  if (stage === "error") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-md w-full max-w-lg p-8 text-center">
          <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mx-auto mb-6">
            <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Algo deu errado
          </h1>
          <p className="text-gray-500 text-sm mb-8">
            {errorMessage || "Erro desconhecido. Tente novamente."}
          </p>
          <button
            onClick={handleReset}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors duration-200"
          >
            Tentar novamente
          </button>
        </div>
      </div>
    );
  }

  return null;
}