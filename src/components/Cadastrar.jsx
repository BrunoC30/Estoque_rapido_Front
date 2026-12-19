import { CapturarImagem } from "./CapturarImagem";
import { useState } from "react";
const Cadastrar = ({codigo}) => {
    const [codigoEditavel,setCodigoEditavel] = useState(codigo);
    return (
        <div>
            <div className="py-4 flex justify-center">
                <h1 className="font-bold text-[2rem]">Cadastrar</h1>
            </div>

            <div className="flex justify-center">
                <div className=" rounded-md w-80 min-h-120 bg-card-bg pb-3">
                    <div className="flex gap-4 flex-col items-center py-3">
                        <CapturarImagem />
                        <div className="flex w-67">
                            <select name="" id="" className="bg-action-indigo px-4 py-1 rounded-md">
                                <option value="Categoria">Categoria</option>
                                <option value="Categoria">Categoria</option>
                                <option value="Categoria">Categoria</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center flex-col gap-3 py-1">
                        <input className="w-67 h-10 text-[1.4rem] pl-3 bg-input-bg rounded-md" type="text" placeholder="Nome" />
                        <input className="w-67 h-10 text-[1.4rem] pl-3 bg-input-bg rounded-md" type="text" placeholder="Valor" />
                        <input className="w-67 h-10 text-[1.4rem] pl-3 bg-input-bg rounded-md" type="text" placeholder="Código"  onChange={(e) => setCodigoEditavel(e.target.value)} value={codigoEditavel} />
                    </div>
                    <div className="flex justify-center py-3">
                        <button className="bg-action-indigo font-bold h-10 w-30 rounded-md">Ok</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cadastrar;