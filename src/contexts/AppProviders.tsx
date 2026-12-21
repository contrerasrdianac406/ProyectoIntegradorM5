import { BrowserRouter } from "react-router-dom"
import { CartProvider } from "./cart/CartProvider";


export const AppProviders = ({children}:{children: React.ReactNode}) => {
    return (
        <BrowserRouter> 
        <CartProvider>{children}</CartProvider>
        </BrowserRouter>

    );
};