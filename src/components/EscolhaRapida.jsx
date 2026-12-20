import ProductFormModal from "./ProductFormModal";
import AcaoRapida from "./AcaoRapida";
import Cadastrar from "./Cadastrar";
import { useState } from "react";
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

const EscolhaRapida = () => {
    const [tela, setTela] = useState('scannear');
    const [jaExiste, setJaExiste] = useState(null);
    const [novoCodigo, setNovoCodigo] = useState('');
    const [produto,setProduto] = useState(null);
    const [consultando, setConsultando] = useState(false);
    const [erroConsulta, setErroConsulta] = useState('');

    function atualizarEstado(novoValor) {
        setTela(novoValor);
    }

    function concluirCadastro(novoProduto) {
        setProduto(novoProduto);
        setJaExiste(true);
    }

    async function checarEstoque(codigo) {
        const codigoNormalizado = String(codigo ?? '').trim();
        if (!codigoNormalizado) {
            setErroConsulta('Informe um código de barras válido.');
            setJaExiste(null);
            return;
        }

        setNovoCodigo(codigoNormalizado);
        setJaExiste(null);
        setErroConsulta('');
        setConsultando(true);

        try {
            const urlBase = API_BASE_URL.replace(/\/$/, '');
            const resposta = await fetch(
                `${urlBase}/products/${encodeURIComponent(codigoNormalizado)}`
            );

            if (resposta.status === 404) {
                setJaExiste(false);
                return;
            }

            if (!resposta.ok) {
                let mensagem = 'Não foi possível consultar o produto.';
                try {
                    const resultado = await resposta.json();
                    if (typeof resultado === 'string') {
                        mensagem = resultado;
                    } else {
                        mensagem = resultado.error || resultado.res || mensagem;
                    }
                } catch {
                    // Mantém a mensagem padrão se a resposta não for JSON.
                }
                throw new Error(mensagem);
            }

            const dados = await resposta.json();
            setProduto(dados);
            setJaExiste(true);
        } catch (erro) {
            setErroConsulta(erro.message || 'Erro ao consultar o produto.');
        } finally {
            setConsultando(false);
        }
    }

    return (<div>
        {tela === 'scannear' && (
            <ProductFormModal respostaFilho={atualizarEstado} checarCadastro={checarEstoque} />
        )}
        {tela === 'formulario' && consultando && (
            <p role="status">Consultando produto...</p>
        )}
        {tela === 'formulario' && !consultando && erroConsulta && (
            <div role="alert">
                <p>{erroConsulta}</p>
                <button type="button" onClick={() => checarEstoque(novoCodigo)}>
                    Tentar novamente
                </button>
            </div>
        )}
        {tela === 'formulario' && !consultando && !erroConsulta && jaExiste === true && (
            <AcaoRapida respostaFilho={atualizarEstado} objetoProduto={produto}
            />
        )}
        {tela === 'formulario' && !consultando && !erroConsulta && jaExiste === false && (
            <Cadastrar codigo={novoCodigo} onCadastrado={concluirCadastro} />
        )}
    </div>);
}

export default EscolhaRapida;