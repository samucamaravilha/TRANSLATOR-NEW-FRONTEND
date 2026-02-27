import { useState, useRef } from "react";
import { uploadScreenplay } from "../services/api";

interface UploadPageProps {
  onUploadSuccess: (sessionId: string) => void;
}

export default function UploadPage({ onUploadSuccess }: UploadPageProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(selected: File) {
    if (!selected.name.endsWith(".fountain")) {
      setError("Apenas arquivos .fountain são aceitos.");
      return;
    }
    setError(null);
    setFile(selected);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFile(dropped);
  }

  async function handleSubmit() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const response = await uploadScreenplay(file);
      onUploadSuccess(response.session_id);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Erro ao enviar o roteiro.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-lg p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Tradutor de Roteiros
        </h1>
        <p className="text-gray-500 mb-8 text-sm">
          Envie um roteiro em inglês no formato <span className="font-mono">.fountain</span> e receba a tradução em português brasileiro.
        </p>

        {/* Drop zone */}
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors duration-200 mb-6
            ${dragging ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"}
          `}
        >
          <input
            ref={inputRef}
            type="file"
            accept=".fountain"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
          {file ? (
            <div>
              <p className="text-blue-600 font-medium">{file.name}</p>
              <p className="text-gray-400 text-sm mt-1">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>
          ) : (
            <div>
              <p className="text-gray-500">Arraste o arquivo aqui</p>
              <p className="text-gray-400 text-sm mt-1">ou clique para selecionar</p>
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-500 text-sm mb-4">{error}</p>
        )}

        <button
          onClick={handleSubmit}
          disabled={!file || loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-colors duration-200"
        >
          {loading ? "Enviando..." : "Traduzir Roteiro"}
        </button>
      </div>
    </div>
  );
}