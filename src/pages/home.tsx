import { useNavigate } from "react-router"

useNavigate

export function Home(){
    const navigate = useNavigate()
    return(
    <>
        <h1>página Home</h1>

        <nav>
            <a href="/products"> Produtos</a>
            <a href="/products?category=tvs&orice=2000"> Categorias</a>

            <button type="button" onClick={() => navigate("/products")}>
                Ver produtos
            </button>
        </nav>
    </>
    )
}