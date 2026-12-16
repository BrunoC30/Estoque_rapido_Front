import { useEffect, useId, useRef, useState } from 'react';

function getErrorMessage(error) {
  if (error instanceof Error) return error.message;
  return String(error);
}

function getCameraSupportError() {
  if (typeof window === 'undefined') return '';
  if (!window.isSecureContext) {
    return 'A câmera só funciona em HTTPS ou localhost. Abra o endereço seguro do túnel.';
  }
  if (typeof navigator.mediaDevices?.getUserMedia !== 'function') {
    return 'Este navegador não disponibilizou a API de câmera. Atualize o navegador e tente novamente.';
  }
  return '';
}

function getScannerError(error) {
  const message = getErrorMessage(error);
  if (/notallowed|permission/i.test(message)) {
    return 'A permissão da câmera foi negada. Autorize o acesso à câmera nas configurações do navegador para este site.';
  }
  if (/notfound|requested device/i.test(message)) {
    return 'Nenhuma câmera compatível foi encontrada neste dispositivo.';
  }
  return `Não foi possível iniciar a leitura: ${message}`;
}

export default function BarcodeScanner({ onDetected, onClose }) {
  const readerId = `barcode-reader-${useId().replace(/:/g, '')}`;
  const onDetectedRef = useRef(onDetected);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(getCameraSupportError);

  useEffect(() => {
    onDetectedRef.current = onDetected;
  }, [onDetected]);

  useEffect(() => {
    if (getCameraSupportError()) return undefined;

    let scanner;
    let disposed = false;
    let startSettled = false;
    let hasDetected = false;
    let stopPromise;

    const stopScanner = () => {
      if (!scanner) return Promise.resolve();
      if (!stopPromise) {
        stopPromise = Promise.resolve()
          .then(() => (scanner.isScanning ? scanner.stop() : undefined))
          .then(() => scanner.clear());
      }
      return stopPromise;
    };

    const handleDetected = (decodedText) => {
      if (disposed || hasDetected || !decodedText?.trim()) return;
      hasDetected = true;
      onDetectedRef.current?.(decodedText);
      stopScanner().catch((stopError) => {
        console.error('Erro ao liberar a câmera do leitor:', stopError);
      });
    };

    Promise.resolve()
      .then(async () => {
        if (disposed) return undefined;
        const { Html5Qrcode, Html5QrcodeSupportedFormats } = await import('html5-qrcode');
        if (disposed) return undefined;

        scanner = new Html5Qrcode(readerId, {
          formatsToSupport: [
            Html5QrcodeSupportedFormats.EAN_13,
            Html5QrcodeSupportedFormats.EAN_8,
            Html5QrcodeSupportedFormats.UPC_A,
            Html5QrcodeSupportedFormats.UPC_E,
            Html5QrcodeSupportedFormats.CODE_128,
            Html5QrcodeSupportedFormats.CODE_39,
            Html5QrcodeSupportedFormats.ITF,
            Html5QrcodeSupportedFormats.CODABAR,
          ],
          verbose: false,
        });

        return scanner.start(
          { facingMode: 'environment' },
          {
            fps: 10,
            qrbox: (viewfinderWidth, viewfinderHeight) => ({
              width: Math.min(Math.floor(viewfinderWidth * 0.9), 480),
              height: Math.min(Math.floor(viewfinderHeight * 0.42), 180),
            }),
            videoConstraints: {
              facingMode: { ideal: 'environment' },
              width: { ideal: 1920 },
              height: { ideal: 1080 },
            },
          },
          handleDetected
        );
      })
      .then(() => {
        startSettled = true;
        if (disposed || hasDetected) return stopScanner();
        setIsReady(true);
        return undefined;
      })
      .catch((startError) => {
        startSettled = true;
        if (disposed) {
          return stopScanner().catch((stopError) => {
            console.error('Erro ao liberar a câmera do leitor:', stopError);
          });
        }
        setError(getScannerError(startError));
        return undefined;
      });

    return () => {
      disposed = true;
      if (startSettled) {
        stopScanner().catch((stopError) => {
          console.error('Erro ao liberar a câmera do leitor:', stopError);
        });
      }
    };
  }, [readerId]);

  return (
    <div className="rounded-xl border border-neutral-700 bg-neutral-900 p-4 text-neutral-100">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium">Aponte a câmera para o código de barras</p>
          <p className="text-xs text-neutral-400">
            Aproxime para o código ocupar boa parte da faixa, evite reflexos e mantenha o celular firme.
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-lg bg-neutral-800 px-3 py-1 text-xs hover:bg-neutral-700"
          >
            Fechar
          </button>
        )}
      </div>

      <div
        id={readerId}
        className="relative min-h-64 w-full overflow-hidden rounded-lg bg-black [&_video]:h-full [&_video]:w-full [&_video]:object-contain"
        aria-label="Imagem ao vivo da câmera para leitura do código de barras"
      />

      {error ? (
        <p role="alert" className="mt-3 text-sm text-red-300">
          {error}
        </p>
      ) : (
        <p role="status" className="mt-3 text-sm text-neutral-300">
          {isReady ? 'Leitor ativo. Aguardando um código válido...' : 'Iniciando a câmera...'}
        </p>
      )}
    </div>
  );
}
