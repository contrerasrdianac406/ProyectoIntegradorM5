import { useCart } from "../contexts/cart/useCart";
import { useProducts } from "../contexts/products/useProducts";


export function ProductList (){
    const {addToCart} = useCart();
    const {products, isLoading, error } = useProducts();

    return (
        <section>
            <h1> Nuestros productos</h1>
            {error && <p> ❌ {error} </p>}

            {isLoading && <p> Cargando Productos ... </p>}
            
            <div className="productGrid">
                {products.map((product) => (
                    <article key={product.id}>
                        <img src={product.image} 
                        alt={product.name} 
                        width="200"
                        loading="lazy"
                        />
                        <button onClick={() => addToCart(product)}>
                            Agregar al carrito
                        </button>
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                        <p>Precio:${product.price}</p>
                        <p>Stock:{product.stock}</p>
                        </article>
                ))}

            </div>
        </section>
    )
}


