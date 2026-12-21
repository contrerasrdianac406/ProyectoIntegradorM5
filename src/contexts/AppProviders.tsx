import { BrowserRouter } from "react-router-dom"
import { CartProvider } from "./cart/CartProvider";
import{ ThemeProvider } from "./theme/ThemeProvider";



export const AppProviders = ({children}:{children: React.ReactNode}) => {
    return (
        <BrowserRouter>
            <ThemeProvider>
                <CartProvider>{children}</CartProvider>
            </ThemeProvider> 
        </BrowserRouter>
    );
};