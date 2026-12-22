import { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

function formatarValidade(valor) {
    const digitos = valor.replace(/\D/g, "").slice(0, 8);
    if (digitos.length <= 2) return digitos;
    if (digitos.length <= 4) return `${digitos.slice(0, 2)}/${digitos.slice(2)}`;
    return `${digitos.slice(0, 2)}/${digitos.slice(2, 4)}/${digitos.slice(4)}`;
}

function converterValidadeParaISO(valor) {
    const digitos = valor.replace(/\D/g, "");
    let dia;
    let mes;
    let ano;

    if (/^\d{4}$/.test(digitos)) {
        dia = Number(digitos.slice(0, 2));
        mes = Number(digitos.slice(2, 4));
        ano = new Date().getFullYear();
    } else if (/^\d{8}$/.test(digitos)) {
        dia = Number(digitos.slice(0, 2));
        mes = Number(digitos.slice(2, 4));
        ano = Number(digitos.slice(4, 8));
    } else {
        throw new Error("Informe a validade como DDMM ou DDMMAAAA.");
    }

    const bissexto = ano % 4 === 0 && (ano % 100 !== 0 || ano % 400 === 0);
    const diasPorMes = [31, bissexto ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (ano < 1 || mes < 1 || mes > 12 || dia < 1 || dia > diasPorMes[mes - 1]) {
        throw new Error("A validade informada não é uma data válida.");
    }

    return `${String(ano).padStart(4, "0")}-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
}

const AcaoRapida = ({ respostaFilho, objetoProduto }) => {
    const [tipo, setTipo] = useState('decisao');
    const [acao, setAcao] = useState('');
    const [semValidade, setSemValidade] = useState(false);
    const [quantidade, setQuantidade] = useState('');
    const [validade, setValidade] = useState('');
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState('');

    async function registrarMovimento(event) {
        event.preventDefault();
        setEnviando(true);
        setErro('');

        try {
            const dados = {
                product_id: objetoProduto.id,
                quantity: Number(quantidade),
                expires_at: semValidade ? null : converterValidadeParaISO(validade),
            };
            const endpoint = acao === 'Entrada' ? 'entrada' : 'saida';
            const urlBase = API_BASE_URL.replace(/\/$/, '');
            const resposta = await fetch(`${urlBase}/movements/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dados),
            });
            const resultado = resposta.headers.get('content-type')?.includes('application/json')
                ? await resposta.json()
                : null;

            if (!resposta.ok) {
                throw new Error(resultado?.error || 'Não foi possível registrar a movimentação.');
            }

            respostaFilho('scannear');
        } catch (erroEnvio) {
            setErro(erroEnvio.message || 'Erro ao enviar a movimentação.');
        } finally {
            setEnviando(false);
        }
    }

    return (
        <div className="">
            <div className="flex justify-center pt-5">

                <div className="pt-3 bg-card-bg h-50 w-90 flex flex-col items-center gap-3 rounded-md">
                    <h1 className="font-bold text-[1.7rem]">{objetoProduto.name}</h1>
                    {objetoProduto.img_url && (
                        <img className="h-30 w-80 object-cover"
                        src={objetoProduto.img_url} alt={objetoProduto.name} />
                    )}
                    {!objetoProduto.img_url && (
                        <div aria-hidden="true" className="h-30 w-80 rounded-md bg-input-bg" />
                    )}
                </div>

            </div>

            {tipo === 'decisao' && (
                <div className="py-4 px-6 flex h-91 gap-3 text-[1.7rem] font-bold">
                    <button className="flex-1 bg-status-ok rounded-md"
                        onClick={() => { setTipo('confirmar'); setAcao('Entrada'); }}>Adicionar ao estoque</button>
                    <button className="flex-1 bg-action-sky rounded-md"
                        onClick={() => { setTipo('confirmar'); setAcao('Venda'); }}>Vender</button>
                </div>
            )}

            {tipo === "confirmar" && (
                <form className="flex justify-center pt-5" onSubmit={registrarMovimento}>
                    <div className="flex gap-4 py-7 w-90 min-h-78 flex-col bg-card-bg rounded-md">
                        <div className="flex justify-center">
                            <input className="pl-5 text-[1.5rem] bg-input-bg h-15 rounded-md w-70"
                                type="number" name="quantity" min="1" step="1" required
                                placeholder="Unidades" value={quantidade}
                                onChange={(event) => setQuantidade(event.target.value)}
                                disabled={enviando} />
                        </div>

                        <div className="flex justify-center">
                            <input className="pl-5 text-[1.5rem] bg-input-bg h-15 rounded-md w-70"
                                type="text" inputMode="numeric" name="expires_at"
                                aria-label="Validade no formato DDMM ou DDMMAAAA"
                                maxLength={10} required={!semValidade}
                                placeholder="Validade"
                                value={validade}
                                onChange={(event) => setValidade(formatarValidade(event.target.value))}
                                disabled={semValidade || enviando} />
                        </div>
                        <p className="-mt-3 text-center text-sm text-ink-muted">
                            DDMM usa o ano atual.
                        </p>
                        <div className="flex justify-center">
                            <label className="text-[1.3rem]">
                                <input
                                    className="mr-4"
                                    type="checkbox"
                                    checked={semValidade}
                                    onChange={(event) => setSemValidade(event.target.checked)}
                                    disabled={enviando}
                                />Sem validade</label>
                        </div>
                        <div className="flex justify-center p-2">
                            <button type="submit" disabled={enviando}
                                className="text-[1.4rem] h-12 w-25 bg-action-indigo rounded-md disabled:opacity-50">
                                {enviando ? 'Enviando...' : 'Ok'}
                            </button>
                        </div>
                        {erro && <p role="alert" className="px-3 text-center">{erro}</p>}
                    </div>
                </form>
            )}
        </div>
    );
}

export default AcaoRapida;