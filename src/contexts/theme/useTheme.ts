import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

//Se crea el hook para podero usar en cualquier lugar del código
export const useTheme = () => {
    const context = useContext(ThemeContext);

    if(!context){
        throw new Error ("useTheme debe utilizarse dentro de ThemeProvider.");
    }

    return context;
}