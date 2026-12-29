import { BrowserRouter } from "react-router-dom"
import { CartProvider } from "./cart/CartProvider";
import{ ThemeProvider } from "./theme/ThemeProvider";
import { ProductsProvider } from "./products/ProductsProvider";



export const AppProviders = ({children}:{children: React.ReactNode}) => {
    return (
        <BrowserRouter>
            <ThemeProvider>
                <ProductsProvider>
                    <CartProvider>{children}</CartProvider>
                </ProductsProvider>
            </ThemeProvider> 
        </BrowserRouter>
    );
};