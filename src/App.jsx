import React, { useEffect, useState } from 'react';
import ProductList from './components/ProductList';

const App = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products?limit=20')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.log('Error fetching products:', err));
  }, []);


// we can add more than 20 products 

//   useEffect(() => {
//   fetch('https://fakestoreapi.com/products')
//     .then(res => res.json())
//     .then(data => {
//       const addMore = [...data, ...data.slice(0, 10)];
//       setProducts(addMore);
//     })
//     .catch(err => console.log('Error fetching products:', err));
// }, []);

  return (
    <div>
      <header className="site-header">
    <div className="container">
      <h1 style={{ textAlign: 'center', margin: '2rem 0' }}><u><b>FakeStore Products</b></u></h1>
    </div>
       </header>
           
      <ProductList products={products} />

    </div>
   

  );
};

export default App;
