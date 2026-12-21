import { useMemo, useState, type ReactNode } from "react";
import { CartContext } from "./CartContext";
import type { CartItem } from "../../types/cartItem.types";
import type { Product } from "../../types/product.types";

export const CartProvider = ({children}:{children: ReactNode}) => {

    //* 1. Estados
    const [items,setItems] = useState<CartItem[]>([]);

    //* 2. Estados derivados
    // Recorre todo el arreglo y genera con el reduce un valor unico que indica la cantidad que hay en el carrito
    const totalItems = items.reduce((total, item) => total + item.quantity,0,
        );

    //Suma total del precio que tengo dentro del carrito 
    const totalPrice= Math.round(
        items.reduce(
            (total,item) => 
                total + item.product.price*item.quantity,
            0,
        )*100,
    )/100;

    //* 3. Acciones (Lógica que modifica los estados):

    const addToCart =(product:Product) => {
        setItems((prev) => {
            const existingItem = prev.find (
                (item) => item.product.id === product.id,
            );

            //*¿El producto ya esta en el carrito? me permite incrementar 1 objeto al carrito
            if(existingItem){
                return prev.map((item) =>
                    item.product.id === product.id
                    ?{...item,quantity:item.quantity +1}
                    :item,            
            )
            }
        //* si el producto no existe lo agrega al carrito a el quantity que vale 1
        return [...prev,{product,quantity:1}];
        });
    };

    const decrementQuantity =(id:string) => {
        //Busca el producto por su id y le resta 1
        setItems((prev) =>
            prev
            .map((item) =>
                item.product.id === id
                ?{...item,quantity:item.quantity-1}
                :item,
            )
            // elimina los objetos cuando la cantidad es igual a 0
            .filter((item)=> item.quantity>0),
    
    );
    };
    // permite eliminar objetos del carrito, si ! es diferente del id lo dejo pasar
    const removeFromCart =(id:string) => {
        setItems((prev) =>
            prev.filter((item)=> item.product.id !==id),
        );
    };
    // permite vaciar el carrito 
    const clearCart =() => setItems([]);


    //*4. se crea use memo para que solo se actualiza items, mas cambia o re-renderiza las funciones que estan dentro 
        const value = useMemo(() => {
            return{
                //*Estados:
                items,
                //*Estados dereivados
                totalItems,
                totalPrice,

                //*Acciones (Modifican el Estados):
                addToCart,
                decrementQuantity,
                removeFromCart,
                clearCart,
            };

        },[items]);
        
        //* 5. Valores expuestos a componentes que lo consumen:
        return(
            <CartContext.Provider 
            value={value}
        >
            {children}
            </CartContext.Provider>

        );
        

    return (
        <CartContext.Provider
        value={{
            //* Estado:
            items: items,
            //*Estados derivados:
            totalItems:totalItems,
            totalPrice:totalPrice,

            //Acciones(Modifican el Estado);

            addToCart:addToCart,
            decrementQuantity:decrementQuantity,
            removeFromCart:removeFromCart,
            clearCart:clearCart,
        }}
        >{children}
        </CartContext.Provider>      
    );
    };