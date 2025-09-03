import { useSearchParams } from "react-router"
//para pegar o valor botado no Params da rota
export function Products(){

const [searchParams] = useSearchParams()
//            <a href="/products?category=tvs"> Categorias</a>
const category = searchParams.get('category')
// const price = searchParams.get('price')

    return(
        <div>
            <a href="/">voltar</a>
            <h1>Produtos</h1>

            <p>Aqui é usado o useSearchParams para saber o valor de um parametro após os ?</p>
            <p>products?category=tvs. pega após o ? e fizemos um get no valor de category do link</p>

            {
                category && (
                    <span>
                        categoriaia <strong>{category}</strong>
                        {/* <br />
                        Preço: {price} */}
                    </span>
                )
            }
            <div className="cards">
                <a href="/details/1"> Produto 1</a>
                <a href="/details/2"> produto 2</a>
                <a href="/details/3">produto 3</a>
                <a href="/details/4">produto 4</a>
                <a href="/details/5">produto 5</a>
            </div>
        </div>
    )
}