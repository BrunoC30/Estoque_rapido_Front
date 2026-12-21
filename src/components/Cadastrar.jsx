import { CapturarImagem } from "./CapturarImagem";
import { useState } from "react";
import { CATEGORIAS } from "../constants/categorias";
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

const Cadastrar = ({ codigo, onCadastrado }) => {
    const [codigoEditavel, setCodigoEditavel] = useState(codigo);
    const [nome, setNome] = useState("");
    const [categoria, setCategoria] = useState(CATEGORIAS[0]);
    const [valor, setValor] = useState("");
    const [imagem, setImagem] = useState(null);
    const [enviando, setEnviando] = useState(false);
    const [mensagem, setMensagem] = useState("");

    async function cadastrar(event) {
        event.preventDefault();
        setEnviando(true);
        setMensagem("");

        const dados = new FormData();
        dados.append("barcode", codigoEditavel);
        dados.append("name", nome);
        dados.append("category", categoria);
        dados.append("sale_price", valor);
        if (imagem) dados.append("image", imagem);

        let produtoCadastrado = null;
        try {
            const resposta = await fetch(
                `${API_BASE_URL.replace(/\/$/, "")}/products`,
                { method: "POST", body: dados }
            );
            const resultado = resposta.headers.get("content-type")?.includes("application/json")
                ? await resposta.json()
                : null;

            if (!resposta.ok) {
                throw new Error(resultado?.error || "Não foi possível cadastrar o produto.");
            }

            produtoCadastrado = resultado;
        } catch (erro) {
            setMensagem(erro.message || "Erro ao enviar o cadastro.");
        } finally {
            setEnviando(false);
        }

        if (produtoCadastrado) {
            onCadastrado(produtoCadastrado);
        }
    }

    return (
        <div>
            <div className="py-4 flex justify-center">
                <h1 className="font-bold text-[2rem]">Cadastrar</h1>
            </div>

            <div className="flex justify-center">
                <form onSubmit={cadastrar} className="rounded-md w-80 min-h-120 bg-card-bg pb-3">
                    <div className="flex gap-4 flex-col items-center py-3">
                        <CapturarImagem onImageChange={setImagem} />
                        <div className="flex w-67">
                            <select name="category" id="category" value={categoria} onChange={(e) => setCategoria(e.target.value)} required className="bg-action-indigo px-4 py-1 rounded-md">
                                {CATEGORIAS.map((categoriaOpcao) => (
                                    <option key={categoriaOpcao} value={categoriaOpcao}>
                                        {categoriaOpcao}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex items-center flex-col gap-3 py-1">
                        <input className="w-67 h-10 text-[1.4rem] pl-3 bg-input-bg rounded-md" type="text" name="name" placeholder="Nome" required value={nome} onChange={(e) => setNome(e.target.value)} />
                        <input className="w-67 h-10 text-[1.4rem] pl-3 bg-input-bg rounded-md" type="number" name="sale_price" min="0" step="0.01" placeholder="Valor" required value={valor} onChange={(e) => setValor(e.target.value)} />
                        <input className="w-67 h-10 text-[1.4rem] pl-3 bg-input-bg rounded-md" type="text" name="barcode" placeholder="Código" required onChange={(e) => setCodigoEditavel(e.target.value)} value={codigoEditavel} />
                    </div>
                    <div className="flex justify-center py-3">
                        <button type="submit" disabled={enviando} className="bg-action-indigo font-bold h-10 w-30 rounded-md disabled:opacity-50">
                            {enviando ? "Enviando..." : "Ok"}
                        </button>
                    </div>
                    {mensagem && <p role="status" className="px-3 text-center">{mensagem}</p>}
                </form>
            </div>
        </div>
    );
}

export default Cadastrar;