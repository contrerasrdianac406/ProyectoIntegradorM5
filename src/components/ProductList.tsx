import { useCart } from "../contexts/cart/useCart";
import type { Product } from "../types/product.types";


export const products:Product [] = [
  {
    id: "1",
    name: 'Audífonos Inalámbricos Pro',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    description: 'Audífonos Bluetooth con cancelación activa de ruido y hasta 30 horas de batería.',
    price: 89.99,
    stock: 15,
    categoryId:"accessories"
  },
  {
    id: "2",
    name: 'Teclado Mecánico RGB',
    image: 'https://images.unsplash.com/photo-1520092352425-9699926a9b0b?auto=format&fit=crop&w=600&q=80',
    description: 'Teclado mecánico compacto con switches táctiles e iluminación personalizable.',
    price: 64.5,
    stock: 8,
    categoryId:"accessories"
  },
  {
    id: "3",
    name: 'Mouse Ergonómico Inalámbrico',
    image: 'https://images.unsplash.com/photo-1752421418197-316654990dea?auto=format&fit=crop&w=600&q=80',
    description: 'Mouse óptico de alta precisión con diseño ergonómico y batería recargable.',
    price: 34.99,
    stock: 22,
    categoryId:"accessories"
  },
  {
    id: "4",
    name: 'Monitor LED 24" Full HD',
    image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=600&q=80',
    description: 'Pantalla IPS antirreflejo de 24 pulgadas con frecuencia de actualización de 75 Hz.',
    price: 179.0,
    stock: 5,
    categoryId:"monitors"
  },
  {
    id: "5",
    name: 'Mochila para Laptop 15.6"',
    image: 'https://images.unsplash.com/photo-1596273501583-5bdb2c7220d9?auto=format&fit=crop&w=600&q=80',
    description: 'Mochila resistente al agua con compartimento acolchado para portátil y puerto USB.',
    price: 42.10,
    stock: 12,
    categoryId:"accessories"
  },
];

export function ProductList (){
    const {addToCart} = useCart();
    return (
        <section>
            <h1> Nuestros productos</h1>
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


