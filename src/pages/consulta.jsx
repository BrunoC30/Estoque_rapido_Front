import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CATEGORIAS } from "../constants/categorias";
import ProductDetailsModal from "../components/ProductDetailsModal";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

const Consulta = () => {
    const navigate = useNavigate();
    const [produtos, setProdutos] = useState([]);
    const [busca, setBusca] = useState("");
    const [categoria, setCategoria] = useState("");
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [movimentacoesRecentes, setMovimentacoesRecentes] = useState([]);
    const [carregandoMovimentacoes, setCarregandoMovimentacoes] = useState(true);
    const [erroMovimentacoes, setErroMovimentacoes] = useState("");
    const [produtoSelecionado, setProdutoSelecionado] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function carregarMovimentacoesRecentes() {
            try {
                const resposta = await fetch(
                    `${API_BASE_URL.replace(/\/$/, "")}/dashboard/historico-movimentacoes`,
                    { signal: controller.signal }
                );
                if (!resposta.ok) {
                    throw new Error("Não foi possível carregar as movimentações recentes.");
                }

                const dados = await resposta.json();
                setMovimentacoesRecentes(dados.historico || []);
            } catch (erro) {
                if (erro.name !== "AbortError") {
                    setErroMovimentacoes(erro.message || "Não foi possível carregar as movimentações recentes.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCarregandoMovimentacoes(false);
                }
            }
        }

        carregarMovimentacoesRecentes();
        return () => controller.abort();
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        const timeout = setTimeout(async () => {
            try {
                setCarregando(true);
                setErro("");

                const parametros = new URLSearchParams();
                if (busca.trim()) parametros.set("nome", busca.trim());
                if (categoria) parametros.set("categoria", categoria);

                const query = parametros.toString();
                const resposta = await fetch(
                    `${API_BASE_URL.replace(/\/$/, "")}/products${query ? `?${query}` : ""}`,
                    { signal: controller.signal }
                );
                if (!resposta.ok) {
                    throw new Error("Não foi possível carregar os produtos.");
                }

                setProdutos(await resposta.json());
            } catch (erro) {
                if (erro.name !== "AbortError") {
                    setErro(erro.message || "Não foi possível carregar os produtos.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false);
                }
            }
        }, 300);

        return () => {
            clearTimeout(timeout);
            controller.abort();
        };
    }, [busca, categoria]);

    return (
        <div className="flex flex-col items-center px-4 pt-4">
            <div className="flex w-full max-w-3xl flex-col gap-3 sm:flex-row">
                <input
                    type="search"
                    placeholder="Pesquisar produto..."
                    aria-label="Pesquisar produto pelo nome"
                    value={busca}
                    onChange={(event) => setBusca(event.target.value)}
                    className="h-10  rounded-md bg-input-bg px-4"
                />
                <select
                    aria-label="Filtrar por categoria"
                    value={categoria}
                    onChange={(event) => setCategoria(event.target.value)}
                    className="h-10 rounded-md bg-input-bg px-4"
                >
                    <option value="">Todas as categorias</option>
                    {CATEGORIAS.map((opcao) => (
                        <option key={opcao} value={opcao}>
                            {opcao}
                        </option>
                    ))}
                </select>
            </div>

            {erro ? (
                <p role="alert" className="py-8 text-center text-red-300">{erro}</p>
            ) : carregando ? (
                <p role="status" className="py-8 text-center text-ink-muted">Carregando produtos...</p>
            ) : produtos.length === 0 ? (
                <div className="mt-6 flex h-48 w-40 items-center justify-center rounded-md bg-surface-field px-4 text-center text-ink-muted">
                    Sem produtos
                </div>
            ) : (
                <div className="grid w-full max-w-3xl grid-cols-2 gap-4 py-6 sm:grid-cols-3 md:grid-cols-4">
                    {produtos.map((produto) => (
                        <button
                            type="button"
                            key={produto.id}
                            onClick={() => setProdutoSelecionado(produto)}
                            aria-label={`Ver detalhes de ${produto.name}`}
                            className="flex min-h-48 w-full flex-col overflow-hidden rounded-md bg-surface-field text-left"
                        >
                            {produto.img_url ? (
                                <img
                                    src={produto.img_url}
                                    alt={produto.name}
                                    className="h-32 w-full object-cover"
                                />
                            ) : (
                                <div className="h-32 w-full bg-input-bg" />
                            )}
                            <div className="flex flex-1 flex-col gap-1 p-3 text-ink-primary">
                                <p className="truncate font-bold">{produto.name}</p>
                                {produto.category && (
                                    <p className="truncate text-sm text-ink-muted">{produto.category}</p>
                                )}
                                <p className="mt-auto text-sm text-ink-muted">
                                    {Number(produto.sale_price).toLocaleString("pt-BR", {
                                        style: "currency",
                                        currency: "BRL",
                                    })}
                                </p>
                            </div>
                        </button>
                    ))}
                </div>
            )}

            <section className="w-full max-w-3xl pb-6" aria-labelledby="movimentacoes-recentes-titulo">
                <h2 id="movimentacoes-recentes-titulo" className="py-2 text-lg font-bold text-ink-primary">
                    Produtos movimentados recentemente
                </h2>
                {erroMovimentacoes ? (
                    <p role="alert" className="py-4 text-center text-red-300">{erroMovimentacoes}</p>
                ) : carregandoMovimentacoes ? (
                    <p role="status" className="py-4 text-center text-ink-muted">Carregando movimentações...</p>
                ) : movimentacoesRecentes.length === 0 ? (
                    <div className="flex h-24 items-center justify-center rounded-md bg-surface-field px-4 text-center text-ink-muted">
                        Sem movimentações recentes
                    </div>
                ) : (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                        {movimentacoesRecentes.map((movimentacao) => (
                            <div
                                key={movimentacao.id}
                                className="flex min-h-40 flex-col overflow-hidden rounded-md bg-surface-field"
                            >
                                {movimentacao.product?.img_url ? (
                                    <img
                                        src={movimentacao.product.img_url}
                                        alt={movimentacao.product.name}
                                        className="h-24 w-full object-cover"
                                    />
                                ) : (
                                    <div className="h-24 w-full bg-input-bg" />
                                )}
                                <div className="flex flex-1 flex-col gap-1 p-3 text-ink-primary">
                                    <p className="truncate font-bold">
                                        {movimentacao.product?.name || "Produto"}
                                    </p>
                                    <p className="mt-auto text-sm text-ink-muted">
                                        {movimentacao.type}: {movimentacao.quantity}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {produtoSelecionado && (
                <ProductDetailsModal
                    key={produtoSelecionado.id}
                    produto={produtoSelecionado}
                    onClose={() => setProdutoSelecionado(null)}
                    onOperate={(barcode) => {
                        setProdutoSelecionado(null);
                        navigate("/", { state: { barcode } });
                    }}
                />
            )}
        </div>
    );
}

export default Consulta;