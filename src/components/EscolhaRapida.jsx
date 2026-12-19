import ProductFormModal from "./ProductFormModal";
import AcaoRapida from "./AcaoRapida";
import Cadastrar from "./Cadastrar";
import { useState } from "react";

const EscolhaRapida = () => {
    const [tela,setTela] = useState('scannear'); //scannear / formulario 
    const [jaExiste, setJaExiste] = useState(true)
    const [novoCodigo,setNovoCodigo] = useState('')
    function atualizarEstado(novoValor){
        setTela(novoValor);
    }
    
    async function checarEstoque(codigo){
        //logica assincrona
        const resposta = 'json'
        if(resposta=='json'){
            setJaExiste(true)
        }else{
            setJaExiste(false)
            setNovoCodigo(codigo)
        }
    }
    
    return ( <div>
        {tela==='scannear'&&(
            <ProductFormModal respostaFilho={atualizarEstado} checarCadastro={checarEstoque}/> // checarCadastro={checarEstoque}
        )}
        {tela==='formulario'&&  jaExiste===true&&(
            
            <AcaoRapida respostaFilho={atualizarEstado} 
             />
        )}
        {jaExiste === false &&(
            <Cadastrar codigo={novoCodigo}/> //aqui vai ter a tela de cadastro
        )}
    </div> );
}
 
export default EscolhaRapida;