import { useCart } from "../contexts/cart/useCart"

export function CartList(){
    // llamamos la hook quien es quien comparte todo lo del carrito   
    const {items,addToCart,decrementQuantity,removeFromCart,clearCart} = useCart()

    return(
        <section>
            <h1>Carrito de compras</h1>
            {items.length ===0 ?(
                <p className="emptyMessage">
                    Aún no hay productos en el carrito
                </p>
            ) :(
            <>
                <div>
                    {items.map((item:any) => (
                        <article key = {item.product.id} className="carsItem">
                            <span>
                                {item.product.name} - Cantidad:{" "}
                                {item.quantity}
                            </span>
                            <div className="cartButtons">
                                <button onClick={() => {addToCart(item.product)}}>▲</button>
                                <button onClick={() => {decrementQuantity(item.product.id)}}>▼</button>
                                <button onClick={() => {removeFromCart(item.product.id)}}>Quitar</button>
                            </div>
                        </article>
                        
                    ))}
                </div>
                <article className="cartItem">
                    <span> Productos en el carrito : -- - total: $ ---</span>
                    <button onClick={clearCart}>limpiar Carrito </button>
                </article>
            </>        
        )}
        </section>
    )}
