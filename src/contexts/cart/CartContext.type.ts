import type { CartItem } from "../../types/cartItem.types"; 
import type { Product } from "../../types/product.types";

//* Types:
export interface CartContextType {
    //* Estado del carrito
    items:CartItem [];

    //* Estados derivados:
    totalItems:number;
    totalPrice:number;

    //* Funciones: 
    addToCart : (product:Product) => void;
    decrementQuantity:(id:string) => void;
    removeFromCart:(id:string) => void;
    clearCart:() => void;

}