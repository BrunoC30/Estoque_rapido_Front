const Dashboard = () => {
    return ( 
    <div className="flex items-center flex-col gap-5 text-ink-muted pt-2">
        <div className="w-90 h-52 bg-card-bg rounded-lg flex flex-col justify-center gap-3 text-[1.7rem] pl-3">
            <div className="flex gap-3">
                <p className="font-bold rounded-md bg-status-crit w-23 h-11 bg-black flex justify-center text-ink-primary">25</p>
                <p>Estão vencidos</p>
            </div>
            <div className="flex gap-3">
                <p className="font-bold rounded-md bg-status-soon w-23 h-11 bg-black flex justify-center text-ink-primary">35</p>
                <p>Com data proxima</p>
            </div>
            <div className="flex gap-3">
                <p className="font-bold rounded-md bg-status-ok w-23 h-11 bg-black flex justify-center text-ink-primary">240</p>
                <p>Dentro do prazo</p>
            </div>
        </div>

        <div className="flex gap-6">
            <div className=" flex flex-col items-center text-center justify-center w-42 h-60 bg-card-bg rounded-lg">
                <p className=" text-status-ok h-17 font-bold text-[3rem]">300</p>
                <p className="text-[1.4rem]">Produtos no estoque</p>
            </div>
            <div className=" flex flex-col items-center text-center justify-center w-42 h-60 bg-card-bg rounded-lg">
                <p className=" text-status-crit h-17 font-bold text-[3rem]">5</p>
                <p className="text-[1.4rem]">Produtos com estoque baixo</p>
            </div>
        </div>
        <div className="w-90 h-24 bg-card-bg rounded-lg flex gap-10 items-center justify-center">
            <div className="flex flex-col text-[1.6rem] ">
                <p>Entrada</p>
                <p className="font-bold text-action-sky">+20</p>
            </div>
            <div className="flex flex-col text-[1.6rem] ">
                <p>Saida</p>
                <p className="font-bold text-action-sky-muted">-10</p>
            </div>
        </div>
    </div> 
    );
}
 
export default Dashboard;