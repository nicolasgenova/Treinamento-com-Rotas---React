//import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
//import { Header } from '../../components/header'


export function Produtos(){
    const { id } = useParams();
    return(
        <div>
           <br/>
            <hr/>
            <span>
                Bem vindo ao produto {id}
            </span>
        </div>
    )
}