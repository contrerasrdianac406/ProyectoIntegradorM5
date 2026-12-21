import { useEffect,useMemo,useState, type PropsWithChildren } from "react";
import {ThemeContext}from "./ThemeContext";
import type { Theme } from "./ThemeContext.type";



function getInitialTheme (): Theme {
    //1. Se comprueba si exite estado en LocalStorage: valido la seleccion inicial y lo guardo asi el usuario genere un refresh
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark"){
        return savedTheme;
    }

    //2. Si no existe tema en localStorage, lo tomamos del sistema:
    const systemTheme =
    typeof window !== "undefined" && 
    window.matchMedia &&
    window.matchMedia("(preferes-color-scheme: dark)").matches
    ? "dark"
    : "light";

    //3. Se actualiza tema en localStorage:
    localStorage.setItem("theme", systemTheme);

    return systemTheme;

}

//
export function ThemeProvider({children}: PropsWithChildren){
    // React ejecuta esta funcion una sola vez
    const [theme,setTheme] = useState<Theme>(getInitialTheme);

    //Actualiza tema al cargar la aplicacion o modificar el tema 
    useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
}, [theme]);

    //Cambia el tema y actualiza en localStorage
    function toggleTheme () {
        const newTheme = theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", newTheme);
        setTheme(newTheme);
    }

    //Memoriza el valor que recibe del context
    const value = useMemo(
        () => ({
            theme,
            toggleTheme,
        }),
        [theme, toggleTheme],
    );

    return (
        <ThemeContext.Provider value = {value}>{children}</ThemeContext.Provider>
    );


}