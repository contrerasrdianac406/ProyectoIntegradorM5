import { useEffect, useMemo, useState } from "react";
import { getProducts } from "../../services/products.services";
import type { Product } from "../../types/product.types";
import { ProductsContext } from "./ProductsContext";



// Provider: es el componente react que reciben children hijos con los que comparte todo lo que contenga

export const ProductsProvider = ({
    children,
}:{
    children: React.ReactNode;
}) => {

    const [products, setProducts] = useState <Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState ("");


    useEffect(() => {
    const fetchProducts = async () => {
        try {
            //* se trae todos los productos de firebase
            const data = await getProducts();
            setProducts(data);
        //* este es el mensaje del error del servicio    
        } catch (err) {
            setError (
                err instanceof Error ? err.message : "error en obtener los productos",
            );
            //* permite generar el spinner entre tanto se cargen los productos y pasa a false
        } finally {
            setIsLoading(false);
        }
    };

    fetchProducts();
}, []);

    const value = useMemo (
        () => ({products, isLoading , error}),
        [products, isLoading, error],
    );

    return (
        <ProductsContext.Provider value={value}>
            {children}
        </ProductsContext.Provider>
    );

};
