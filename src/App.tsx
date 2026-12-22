import { useEffect, type JSX } from'react';
import { Header } from './components/Header'
import { ProductList } from './components/ProductList'
import { CartList } from './components/CartlList';
import { getProductByCategory } from './services/products.services';



function App () :JSX.Element {
  

  useEffect(()=>{
    getProductByCategory("accessories")
      .then((products) => console.log("Products:", products))
  },[])

  return (
    <div>
      < Header />
      <CartList />
      <ProductList />
      </div>
  );
}

export default App;