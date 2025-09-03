import { Routes, Route } from "react-router";
import { Home } from "../pages/home";
import { Products } from "../pages/products";
import {Details} from '../pages/datails'
import { NotFound } from "../pages/notFound";
import { Layout } from "../components/layout";

// index é pra prevalecer que aquele elemento é a pagina principal
export function Approutes(){
    return(
        <Routes>
            <Route path="/" element={<Layout/>}>
                <Route path="/" index element ={<Home/>}></Route>
                <Route path="/products" element={<Products/>}></Route>
               
            </Route>
            <Route path="/details/:id" element={<Details/>}></Route>
            <Route path="*" element={<NotFound/>}></Route>
        </Routes>
    )
}