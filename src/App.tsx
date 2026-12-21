import type { JSX } from'react';
import {Header} from './components/Header'
import {ProductList} from './components/ProductList'
import { CartList } from './components/CartlList';



function App () :JSX.Element {
  return (
    <div>
      < Header />
      <CartList />
      <ProductList />
      </div>
  );
}

export default App;