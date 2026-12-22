import { useEffect, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

function formatarValidade(validade) {
    if (!validade) return "Sem validade";
    const [ano, mes, dia] = validade.split("-");
    return `${dia}/${mes}/${ano}`;
}

export default function ProductDetailsModal({ produto, onClose, onOperate }) {
    const [lotes, setLotes] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function carregarLotes() {
            try {
                const resposta = await fetch(
                    `${API_BASE_URL.replace(/\/$/, "")}/batches/produto/${produto.id}`,
                    { signal: controller.signal }
                );
                const dados = await resposta.json();

                if (!resposta.ok) {
                    throw new Error(dados.error || "Não foi possível carregar os lotes do produto.");
                }

                setLotes(dados.lotes);
            } catch (erroCarregamento) {
                if (erroCarregamento.name !== "AbortError") {
                    setErro(erroCarregamento.message || "Não foi possível carregar os lotes do produto.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setCarregando(false);
                }
            }
        }

        carregarLotes();
        return () => controller.abort();
    }, [produto.id]);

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
                aria-labelledby="detalhes-produto-titulo"
                className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-card-bg p-5 text-ink-primary shadow-xl"
            >
                <div className="mb-4 flex items-start justify-between gap-4">
                    <h2 id="detalhes-produto-titulo" className="text-xl font-bold">
                        {produto.name}
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Fechar detalhes do produto"
                        className="rounded-md bg-surface-field px-3 py-1 text-ink-primary"
                    >
                        Fechar
                    </button>
                </div>

                {produto.img_url && (
                    <img
                        src={produto.img_url}
                        alt={produto.name}
                        className="mb-4 max-h-64 w-full rounded-md object-cover"
                    />
                )}
                {!produto.img_url && (
                    <div aria-hidden="true" className="mb-4 h-48 w-full rounded-md bg-input-bg" />
                )}

                <p className="mb-5 text-lg">
                    Preço:{" "}
                    <span className="font-bold">
                        {Number(produto.sale_price).toLocaleString("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                        })}
                    </span>
                </p>

                <h3 className="mb-2 font-bold">Lotes e validades</h3>
                {erro ? (
                    <p role="alert" className="py-3 text-red-300">{erro}</p>
                ) : carregando ? (
                    <p role="status" className="py-3 text-ink-muted">Carregando lotes...</p>
                ) : lotes.length === 0 ? (
                    <p className="rounded-md bg-surface-field p-3 text-ink-muted">
                        Nenhum lote cadastrado
                    </p>
                ) : (
                    <ul className="flex flex-col gap-2">
                        {lotes.map((lote) => (
                            <li
                                key={lote.id}
                                className="flex justify-between gap-4 rounded-md bg-surface-field p-3"
                            >
                                <span>Validade: {formatarValidade(lote.expires_at)}</span>
                                <span>Quantidade: {lote.quantity}</span>
                            </li>
                        ))}
                    </ul>
                )}

                <button
                    type="button"
                    onClick={() => onOperate(produto.barcode)}
                    className="mt-5 w-full rounded-md bg-action-indigo px-4 py-3 font-bold text-white"
                >
                    Operar
                </button>
            </section>
        </div>
    );
}
