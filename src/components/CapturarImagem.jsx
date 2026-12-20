import { useEffect, useState } from "react";
import { Camera, RotateCcw } from "lucide-react";

export function CapturarImagem({ onImageChange }) {
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(URL.createObjectURL(file));
    onImageChange(file);
  }

  function limpar() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    onImageChange(null);
  }

  return (
    <div className="space-y-2">
      <label className="relative flex h-48 w-70 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-neutral-700 bg-input-bg hover:border-neutral-500">
        <input
          type="file"
          accept="image/*"
          capture="environment"
          className="sr-only"
          onChange={handleChange}
        />

        {previewUrl ? (
          <img
            src={previewUrl}
            alt="Imagem capturada"
            className="h-full w-70 object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-neutral-400">
            <Camera className="h-7 w-7" />
            <span className="text-sm">Toque para capturar ou escolher</span>
          </div>
        )}
      </label>

      {previewUrl && (
        <button
          type="button"
          onClick={limpar}
          className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Trocar imagem
        </button>
      )}
    </div>
  );
}