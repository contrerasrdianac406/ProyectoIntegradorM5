import type { JSX } from'react';
import {Header} from './components/Header'
import {ProductList} from './components/ProductList'



function App () :JSX.Element {
  return (
    <div>
      < Header />
      <ProductList />
      </div>
  );
}

export default App;