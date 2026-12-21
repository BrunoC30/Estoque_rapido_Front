import { useState } from "react";
import { useEffect } from "react";
const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

const Dashboard = () => {
    const [semaforo, setSemaforo] = useState(null);
    const [total, setTotal] = useState(0);
    const [estoqueBaixo, setEstoqueBaixo] = useState([]);
    const [movimentacoes, setMovimentacoes] = useState([]);

    async function getDashboard() {
        try {
            const respostas = await Promise.all([
                fetch(`${API_BASE_URL}/dashboard/semaforo-validade`),
                fetch(`${API_BASE_URL}/dashboard/estoque-total`),
                fetch(`${API_BASE_URL}/dashboard/produtos-abaixo`),
                fetch(`${API_BASE_URL}/dashboard/historico-movimentacoes`),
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
        <div className="w-90 h-52 bg-card-bg rounded-lg flex flex-col justify-center gap-3 text-[1.7rem] pl-3">
            <div className="flex gap-3">
                <p className="font-bold rounded-md bg-status-crit w-23 h-11 bg-black flex justify-center text-ink-primary">
                    {semaforo?.venc?.qtd ?? 0}
                </p>
                <p>Estão vencidos</p>
            </div>
            <div className="flex gap-3">
                <p className="font-bold rounded-md bg-status-soon w-23 h-11 bg-black flex justify-center text-ink-primary">
                    {semaforo?.prox?.qtd ?? 0}
                </p>
                <p>Com data proxima</p>
            </div>
            <div className="flex gap-3">
                <p className="font-bold rounded-md bg-status-ok w-23 h-11 bg-black flex justify-center text-ink-primary">
                    {semaforo?.ok?.qtd ?? 0}
                </p>
                <p>Dentro do prazo</p>
            </div>
        </div>

        <div className="flex gap-6">
            <div className=" flex flex-col items-center text-center justify-center w-42 h-60 bg-card-bg rounded-lg">
                <p className=" text-status-ok h-17 font-bold text-[3rem]">{total}</p>
                <p className="text-[1.4rem]">Produtos no estoque</p>
            </div>
            <div className=" flex flex-col items-center text-center justify-center w-42 h-60 bg-card-bg rounded-lg">
                <p className=" text-status-crit h-17 font-bold text-[3rem]">{estoqueBaixo.length}</p>
                <p className="text-[1.4rem]">Produtos com estoque baixo</p>
            </div>
        </div>
        <div className="w-90 h-24 bg-card-bg rounded-lg flex gap-10 items-center justify-center">
            <div className="flex flex-col text-[1.6rem] ">
                <p>Entrada</p>
                <p className="font-bold text-action-sky">+{entradas}</p>
            </div>
            <div className="flex flex-col text-[1.6rem] ">
                <p>Saida</p>
                <p className="font-bold text-action-sky-muted">-{saidas}</p>
            </div>
        </div>
    </div> 
    );
}
 
export default Dashboard;