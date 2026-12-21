import {createContext} from "react";
import type { CartContextType } from "./CartContext.type";


//Context:

export const CartContext = createContext<CartContextType | undefined>(
undefined
);
