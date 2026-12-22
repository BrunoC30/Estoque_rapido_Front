import ProductFormModal from "./ProductFormModal";
import AcaoRapida from "./AcaoRapida";
import Cadastrar from "./Cadastrar";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

async function consultarProdutoPorCodigo(codigo, signal) {
    const urlBase = API_BASE_URL.replace(/\/$/, '');
    const resposta = await fetch(
        `${urlBase}/products/${encodeURIComponent(codigo)}`,
        { signal }
    );

    if (resposta.status === 404) return null;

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

    return resposta.json();
}

const EscolhaRapida = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [codigoInicial] = useState(() => location.state?.barcode || '');
    const [tela, setTela] = useState(codigoInicial ? 'formulario' : 'scannear');
    const [jaExiste, setJaExiste] = useState(null);
    const [novoCodigo, setNovoCodigo] = useState(codigoInicial);
    const [produto,setProduto] = useState(null);
    const [consultando, setConsultando] = useState(Boolean(codigoInicial));
    const [erroConsulta, setErroConsulta] = useState('');

    useEffect(() => {
        if (!codigoInicial) return undefined;
        const controller = new AbortController();

        async function carregarProdutoInicial() {
            try {
                const dados = await consultarProdutoPorCodigo(codigoInicial, controller.signal);
                if (controller.signal.aborted) return;

                setProduto(dados);
                setJaExiste(Boolean(dados));
            } catch (erro) {
                if (!controller.signal.aborted) {
                    setErroConsulta(erro.message || 'Erro ao consultar o produto.');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setConsultando(false);
                }
            }
        }

        carregarProdutoInicial();
        navigate(location.pathname, { replace: true, state: null });
        return () => controller.abort();
    }, [codigoInicial, location.pathname, navigate]);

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
            const dados = await consultarProdutoPorCodigo(codigoNormalizado);
            setProduto(dados);
            setJaExiste(Boolean(dados));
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