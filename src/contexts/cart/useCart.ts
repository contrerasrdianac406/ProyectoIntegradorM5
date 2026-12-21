import { useContext } from "react";
import {CartContext} from './CartContext'

// Custom hook: permite acceder al contexto desde cualquier componente
export const useCart = () => {
    //1. Obtenemos contexto 
    // datos desde CartContext sin hook:
    const context = useContext(CartContext);
    //2.Guardian para validación por si acaso no está el context: 
    if (!context) {
        throw new Error("UseCart debe usarse dentro de CartProvider");
    }

    //3. Retornamos el contexto
    return context;


}