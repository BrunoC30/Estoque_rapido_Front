import ProductFormModal from "./ProductFormModal";
import AcaoRapida from "./AcaoRapida";
import { useState } from "react";

const EscolhaRapida = () => {
    const [tela,setTela] = useState('scannear'); //scannear / formulario 
    //const [jaExiste, setJaExiste] = useState(true);
    function atualizarEstado(novoValor){
        setTela(novoValor);
    }
    /*
    async function checarEstoque(){
        try{
        
        if(...){
            setJaExiste(false);
        }
        }catch(e){

        }
    }
    */
    return ( <div>
        {tela==='scannear'&&(
            <ProductFormModal respostaFilho={atualizarEstado}/>
        )}
        {tela==='formulario'&&(
            
            <AcaoRapida respostaFilho={atualizarEstado} // checarCadastro={checarEstoque}
             />
        )}
        {//jaExiste === false &&
            //<Cadastrar/>
            //aqui vai ter a tela de cadastro
        }
    </div> );
}
 
export default EscolhaRapida;