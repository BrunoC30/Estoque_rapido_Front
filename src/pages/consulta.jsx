import { CATEGORIAS } from "../constants/categorias";

const Consulta = () => {
    return (
        <>
            <div className="flex justify-center pt-2">
                <input type="text" placeholder="Pesquisar..."
                 className="bg-input-bg h-10 w-60 pl-5 rounded-md"
                />
            </div>
            <div className="text-[1.5rem] flex flex-col gap-6 items-center py-6">
                {CATEGORIAS.map((categoria) => (
                    <div
                        key={categoria}
                        className="flex justify-center items-center w-90 min-h-14 rounded-md bg-surface-field text-action-indigo text-center px-3"
                    >
                        {categoria}
                    </div>
                ))}
            </div>
            <div className="flex flex-col items-center">
                <div className="w-90">
                <p>Produtos Recentes</p>
                </div>
                <div className="flex gap-6 py-5"> 
                    <div className="w-40 rounded-md h-50 bg-surface-field"></div>
                    <div className="w-40 rounded-md h-50 bg-surface-field"></div>
                </div>
            </div>
        </>
    );
}

export default Consulta;