function formatarValidade(validade) {
    if (!validade) return "Sem validade";
    const [ano, mes, dia] = validade.split("-");
    return `${dia}/${mes}/${ano}`;
}

export default function DashboardDetailsModal({ titulo, itens, tipo, grupos, onClose }) {
    const saoLotes = tipo === "lotes";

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
                aria-labelledby="detalhes-dashboard-titulo"
                className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-card-bg p-5 text-ink-primary shadow-xl"
            >
                <div className="mb-4 flex items-start justify-between gap-4">
                    <h2 id="detalhes-dashboard-titulo" className="text-xl font-bold">{titulo}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-md bg-surface-field px-3 py-1"
                        aria-label="Fechar detalhes"
                    >
                        Fechar
                    </button>
                </div>

                {grupos ? (
                    <div className="flex flex-col gap-5">
                        {grupos.map((grupo) => (
                            <section key={grupo.titulo}>
                                <h3 className={`mb-2 font-bold ${grupo.cor}`}>
                                    {grupo.titulo} <span className="text-sm">({grupo.qtd} unidades)</span>
                                </h3>
                                {grupo.lotes.length === 0 ? (
                                    <p className="rounded-md bg-surface-field p-3 text-ink-muted">
                                        Nenhum lote nesta condição
                                    </p>
                                ) : (
                                    <ul className="flex flex-col gap-2">
                                        {grupo.lotes.map((lote) => (
                                            <li key={lote.id} className="rounded-md bg-surface-field p-3">
                                                <p className="font-bold">{lote.product_name}</p>
                                                <div className="mt-1 flex justify-between gap-3 text-sm text-ink-muted">
                                                    <span>Validade: {formatarValidade(lote.expires_at)}</span>
                                                    <span>Quantidade: {lote.quantity}</span>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        ))}
                    </div>
                ) : itens.length === 0 ? (
                    <p className="rounded-md bg-surface-field p-3 text-center text-ink-muted">
                        Nenhum item nesta condição
                    </p>
                ) : (
                    <ul className="flex flex-col gap-2">
                        {itens.map((item) => (
                            <li
                                key={item.id}
                                className="rounded-md bg-surface-field p-3"
                            >
                                <p className="font-bold">
                                    {saoLotes ? item.product_name : item.name}
                                </p>
                                {saoLotes ? (
                                    <div className="mt-1 flex justify-between gap-3 text-sm text-ink-muted">
                                        <span>Validade: {formatarValidade(item.expires_at)}</span>
                                        <span>Quantidade: {item.quantity}</span>
                                    </div>
                                ) : (
                                    <div className="mt-1 flex justify-between gap-3 text-sm text-ink-muted">
                                        <span>Estoque atual: {item.current_stock}</span>
                                        <span>Estoque mínimo: {item.min_stock}</span>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
