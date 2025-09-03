import { useParams, useNavigate } from "react-router"

export function Details(){
    const {id} = useParams()
    const navigate = useNavigate()
    return(
        <div>
            <button type="button" onClick={() => navigate(-1)}>voltar</button>
            <h1>detalhes</h1>

            <span>
                Id do produto: <strong>{id}</strong>
            </span>
            <p>Aqui é usado o useParams para resgatar aquele item do ID</p>
        </div>
    )
}