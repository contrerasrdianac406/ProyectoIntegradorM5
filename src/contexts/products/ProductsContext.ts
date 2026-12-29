import { createContext } from "react";
import type { ProductsContextType } from "./ProductsContext.types";

//* creación del contexto de productos 
export const ProductsContext = createContext<ProductsContextType>({
    products: [],
    isLoading: true,
    error: "",
});