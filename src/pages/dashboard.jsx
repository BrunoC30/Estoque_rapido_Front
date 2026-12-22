import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardDetailsModal from "../components/DashboardDetailsModal";
import MonthlyMovementsModal from "../components/MonthlyMovementsModal";
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

const Dashboard = () => {
    const [semaforo, setSemaforo] = useState(null);
    const [total, setTotal] = useState(0);
    const [estoqueBaixo, setEstoqueBaixo] = useState([]);
    const [movimentacoes, setMovimentacoes] = useState([]);
    const [detalhes, setDetalhes] = useState(null);
    const [mostrarHistoricoMensal, setMostrarHistoricoMensal] = useState(false);

    async function getDashboard() {
        try {
            const respostas = await Promise.all([
                fetch(`${API_BASE_URL}/dashboard/semaforo-validade`),
                fetch(`${API_BASE_URL}/dashboard/estoque-total`),
                fetch(`${API_BASE_URL}/dashboard/produtos-abaixo`),
                fetch(`${API_BASE_URL}/dashboard/historico-mensal`),
            ]);

            if (respostas.some((resposta) => !resposta.ok)) {
                throw new Error("Não foi possível carregar os dados do dashboard.");
            }

            const [dadosSemaforo, dadosTotal, dadosEstoqueBaixo, dadosMovimentacoes] =
                await Promise.all(respostas.map((resposta) => resposta.json()));

            setSemaforo(dadosSemaforo.semaforo);
            setTotal(Number.parseInt(dadosTotal.total, 10) || 0);
            setEstoqueBaixo(dadosEstoqueBaixo.produtosAbaixo || []);
            setMovimentacoes(dadosMovimentacoes.historico || []);
        } catch (erro) {
            console.error(erro);
        }
    }

    useEffect(() => {
        getDashboard();
    }, []);

    const entradas = movimentacoes
        .filter((movimentacao) => movimentacao.type === "Entrada")
        .reduce((totalMovimentacoes, movimentacao) => totalMovimentacoes + Number(movimentacao.quantity), 0);

    const saidas = movimentacoes
        .filter((movimentacao) => movimentacao.type !== "Entrada")
        .reduce((totalMovimentacoes, movimentacao) => totalMovimentacoes + Number(movimentacao.quantity), 0);

    return ( 
    <div className="flex items-center flex-col gap-5 text-ink-muted pt-2">
        <button
            type="button"
            onClick={() => setDetalhes({
                titulo: "Lotes por validade",
                tipo: "semaforo",
                grupos: [
                    {
                        titulo: "Vencidos",
                        cor: "text-status-crit",
                        qtd: semaforo?.venc?.qtd ?? 0,
                        lotes: semaforo?.venc?.lotes ?? [],
                    },
                    {
                        titulo: "Próximos do vencimento",
                        cor: "text-status-soon",
                        qtd: semaforo?.prox?.qtd ?? 0,
                        lotes: semaforo?.prox?.lotes ?? [],
                    },
                    {
                        titulo: "Dentro do prazo",
                        cor: "text-status-ok",
                        qtd: semaforo?.ok?.qtd ?? 0,
                        lotes: semaforo?.ok?.lotes ?? [],
                    },
                ],
            })}
            className="w-90 h-52 bg-card-bg rounded-lg flex flex-col justify-center gap-3 text-[1.7rem] pl-3 text-left hover:brightness-110"
        >
            <span className="flex gap-3">
                <span className="font-bold rounded-md bg-status-crit w-23 h-11 flex justify-center text-ink-primary">
                    {semaforo?.venc?.qtd ?? 0}
                </span>
                <span className="text-status-crit">Estão vencidos</span>
            </span>
            <span className="flex gap-3">
                <span className="font-bold rounded-md bg-status-soon w-23 h-11 flex justify-center text-ink-primary">
                    {semaforo?.prox?.qtd ?? 0}
                </span>
                <span className="text-status-soon">Com data próxima</span>
            </span>
            <span className="flex gap-3">
                <span className="font-bold rounded-md bg-status-ok w-23 h-11 flex justify-center text-ink-primary">
                    {semaforo?.ok?.qtd ?? 0}
                </span>
                <span className="text-status-ok">Dentro do prazo</span>
            </span>
        </button>

        <div className="flex gap-6">
            <Link
                to="/consulta"
                aria-label="Consultar todos os produtos"
                className="flex flex-col items-center text-center justify-center w-42 h-60 bg-card-bg rounded-lg text-ink-muted no-underline hover:brightness-110"
            >
                <span className="text-status-ok h-17 font-bold text-[3rem]">{total}</span>
                <span className="text-[1.4rem]">Todos os produtos</span>
            </Link>
            <button
                type="button"
                onClick={() => setDetalhes({
                    titulo: "Produtos com estoque baixo",
                    itens: estoqueBaixo,
                    tipo: "produtos",
                })}
                className="flex flex-col items-center text-center justify-center w-42 h-60 bg-card-bg rounded-lg"
            >
                <span className="text-status-crit h-17 font-bold text-[3rem]">{estoqueBaixo.length}</span>
                <span className="text-[1.4rem]">Produtos com estoque baixo</span>
            </button>
        </div>
        <div className="w-90 h-24 bg-card-bg rounded-lg flex gap-10 items-center justify-center">
            <button
                type="button"
                onClick={() => setMostrarHistoricoMensal(true)}
                className="flex flex-col text-[1.6rem] text-left hover:brightness-110"
            >
                <span>Entrada</span>
                <span className="font-bold text-action-sky">+{entradas}</span>
            </button>
            <button
                type="button"
                onClick={() => setMostrarHistoricoMensal(true)}
                className="flex flex-col text-[1.6rem] text-left hover:brightness-110"
            >
                <span>Saida</span>
                <span className="font-bold text-action-sky-muted">-{saidas}</span>
            </button>
        </div>
        {detalhes && (
            <DashboardDetailsModal
                titulo={detalhes.titulo}
                itens={detalhes.itens}
                tipo={detalhes.tipo}
                grupos={detalhes.grupos}
                onClose={() => setDetalhes(null)}
            />
        )}
        {mostrarHistoricoMensal && (
            <MonthlyMovementsModal onClose={() => setMostrarHistoricoMensal(false)} />
        )}
    </div> 
    );
}
 
export default Dashboard;