import { useContext } from "react"
import { ProductsContext } from "./ProductsContext"


//* custom hook para usar el contexto de productos
export const useProducts = () => {
    const context = useContext(ProductsContext);
    if(!context){
        throw new Error ("useProducts debe usarse dentro de productos")
    }
    return context;
};