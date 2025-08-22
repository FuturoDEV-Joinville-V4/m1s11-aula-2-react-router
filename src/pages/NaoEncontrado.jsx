import { Link, useNavigate } from "react-router"

export function NaoEncontradoPage() {
    const navigate = useNavigate()

    function handleBack() {
        navigate(-1)    
    }

    return (
        <div style={{ height: '100vh', width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <h1>Pagina não encontrada</h1>
            <Link to={-2}>Voltar por link</Link>
            <button onClick={handleBack}>Voltar</button>
        </div>
    )
}