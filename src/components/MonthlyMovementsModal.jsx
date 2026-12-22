import { useEffect, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

export default function MonthlyMovementsModal({ onClose }) {
    const [movimentacoes, setMovimentacoes] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function carregarMovimentacoes() {
            try {
                const resposta = await fetch(
                    `${API_BASE_URL.replace(/\/$/, "")}/dashboard/historico-mensal`,
                    { signal: controller.signal }
                );
                const dados = await resposta.json();

                if (!resposta.ok) {
                    throw new Error(dados.error || "Não foi possível carregar o histórico do mês.");
                }

                setMovimentacoes(dados.historico);
            } catch (erroCarregamento) {
                if (erroCarregamento.name !== "AbortError") {
                    setErro(erroCarregamento.message || "Não foi possível carregar o histórico do mês.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false);
                }
            }
        }

        carregarMovimentacoes();
        return () => controller.abort();
    }, []);

    const mesAtual = new Date().toLocaleDateString("pt-BR", {
        month: "long",
        year: "numeric",
    });

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="historico-mensal-titulo"
                className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-card-bg p-5 text-ink-primary shadow-xl"
            >
                <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                        <h2 id="historico-mensal-titulo" className="text-xl font-bold">
                            Histórico de entradas e saídas
                        </h2>
                        <p className="capitalize text-sm text-ink-muted">{mesAtual}</p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Fechar histórico mensal"
                        className="rounded-md bg-surface-field px-3 py-1"
                    >
                        Fechar
                    </button>
                </div>

                {erro ? (
                    <p role="alert" className="py-4 text-center text-red-300">{erro}</p>
                ) : carregando ? (
                    <p role="status" className="py-4 text-center text-ink-muted">
                        Carregando histórico...
                    </p>
                ) : movimentacoes.length === 0 ? (
                    <p className="rounded-md bg-surface-field p-3 text-center text-ink-muted">
                        Nenhuma movimentação neste mês
                    </p>
                ) : (
                    <ul className="flex flex-col gap-2">
                        {movimentacoes.map((movimentacao) => (
                            <li key={movimentacao.id} className="rounded-md bg-surface-field p-3">
                                <div className="flex items-start justify-between gap-3">
                                    <p className="font-bold">
                                        {movimentacao.product?.name || "Produto"}
                                    </p>
                                    <span className={
                                        movimentacao.type === "Entrada"
                                            ? "font-bold text-status-ok"
                                            : "font-bold text-status-crit"
                                    }>
                                        {movimentacao.type}
                                    </span>
                                </div>
                                <div className="mt-1 flex flex-wrap justify-between gap-2 text-sm text-ink-muted">
                                    <span>Quantidade: {movimentacao.quantity}</span>
                                    <time dateTime={movimentacao.created_at}>
                                        {new Date(movimentacao.created_at).toLocaleString("pt-BR")}
                                    </time>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
