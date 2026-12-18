import { useState } from "react";

const AcaoRapida = ({ respostaFilho }) => {
    const [tipo, setTipo] = useState('decisao'); //decisao / confirmar
    const [semValidade, setSemValidade] = useState(false);
    
    return (
        <div className="">
            <div className="flex justify-center pt-5">

                <div className="pt-3 bg-card-bg h-50 w-90 flex flex-col items-center gap-3 rounded-md">
                    <h1 className="font-bold text-[1.7rem]">Refrigerante 200ml</h1>
                    <p className="text-[5rem]">🥤</p>
                </div>

            </div>

            {tipo === 'decisao' && (
                <div className="py-4 px-6 flex h-91 gap-3 text-[1.7rem] font-bold">
                    <button className="flex-1 bg-status-ok rounded-md"
                        onClick={() => setTipo('confirmar')}>Adicionar ao estoque</button>
                    <button className="flex-1 bg-action-sky rounded-md"
                        onClick={() => setTipo('confirmar')}>Vender</button>
                </div>
            )}

            {tipo === "confirmar" && (
                <div className="flex justify-center pt-5">
                    <div className="flex gap-4 py-7 w-90 h-78 flex-col bg-card-bg rounded-md">
                        <div className="flex justify-center">
                            <input className="pl-5 text-[1.5rem] bg-input-bg h-15 rounded-md w-70"
                                type="number" placeholder="Unidades" />
                        </div>

                        <div className="flex justify-center">
                            <input className="pl-5 text-[1.5rem] bg-input-bg h-15 rounded-md w-70"
                                type="date" placeholder="dd/mm" disabled={semValidade} />
                        </div>
                        <div className="flex justify-center">
                        <label className="text-[1.3rem]">
                            <input
                                className="mr-4"
                                type="checkbox"
                                checked={semValidade}
                                onChange={(event) => setSemValidade(event.target.checked)}
                            />Sem validade</label>
                        </div>
                        <div className="flex justify-center p-2">
                            <button className=" text-[1.4rem] h-12 w-25 bg-action-indigo rounded-md" 
                                onClick={() => respostaFilho('scannear')}>Ok</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AcaoRapida;