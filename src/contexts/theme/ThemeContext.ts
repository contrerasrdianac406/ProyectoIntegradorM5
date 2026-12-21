import { createContext } from "react";
import type { ThemeContextType } from "./ThemeContext.type";

//* se crea contexto para poder compartir lo que cree en los tipos
export const ThemeContext = createContext<ThemeContextType | undefined>(
    undefined,
);