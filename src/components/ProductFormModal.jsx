import { useState } from 'react';
import BarcodeScanner from './BarcodeScanner';
import {CameraOff} from "lucide-react"


export default function ProductFormModal({respostaFilho,checarCadastro}) {
  const [barcode, setBarcode] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [wasScanned, setWasScanned] = useState(false);

  const handleCodeDetected = (code) => {
    setBarcode(code);
    setWasScanned(true);
    setIsScanning(false);
    respostaFilho('formulario');
    checarCadastro(code);
    //aqui vai ter uma lógica para checar se existe no estoque 
  };

  const codigoManual = ()=>{
      if(barcode==''){
        setIsScanning((scanning) => !scanning)
      }else{
        setWasScanned(true)
        respostaFilho('formulario');
        checarCadastro(barcode)
      }
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2 flex-col">
    
          {wasScanned && !isScanning && (
            <p role="status" className="text-sm text-emerald-400">
              Código lido: {barcode}
            </p>
          )}

          {!wasScanned && !isScanning&&(
            <div className=" flex justify-center items-center rounded-xl border border-neutral-700 bg-neutral-900 p-4 text-neutral-100 min-h-120">
              <CameraOff className='h-20 w-30 text-status-crit'/>
            </div>
          )}

          {isScanning && (
            <BarcodeScanner
              onDetected={handleCodeDetected}
              onClose={() => setIsScanning(false)}
            />
          )}
              <input
          aria-label="Código de barras do produto"
          type="text"
          value={barcode}
          onChange={(event) => {
            setBarcode(event.target.value);
            setWasScanned(false);
          }}
          placeholder="Código de barras (EAN / SKU)"
          className="flex-1 rounded-lg border border-neutral-700 bg-neutral-800 px-3 py-2 text-white"
        />
        <div className='flex justify-center'>
              <button
          type="button"
          onClick={codigoManual}
          aria-expanded={isScanning}
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500"
        >
          {isScanning ? 'Parar' : 'Escanear'}
        </button>
        </div>
      </div>

    </div>
  );
}