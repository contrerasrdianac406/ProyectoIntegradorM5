export type Theme = "light" | "dark";

//* tipado para hacer el cambio de claro a oscuro

export interface ThemeContextType{
    theme: Theme;
    toggleTheme: () => void;
}