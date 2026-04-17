import { useState } from 'react';
import './App.css';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const products = [
    {
      id: 1,
      name: 'Wireless Mouse',
      category: 'Accessories',
      price: 799,
      inStock: true,
    },
    {
      id: 2,
      name: 'Mechanical Keyboard',
      category: 'Accessories',
      price: 2499,
      inStock: false,
    },
    {
      id: 3,
      name: '27-inch Monitor',
      category: 'Displays',
      price: 12999,
      inStock: true,
    },
    {
      id: 4,
      name: 'USB-C Dock',
      category: 'Peripherals',
      price: 3499,
      inStock: true,
    },
  ];

  const categories = ['All', ...new Set(products.map((product) => product.category))];

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div className="App">
      <main className="container">
        <h1>Dynamic Product Dashboard</h1>
        <p className="subtitle">Mini project using React state variables for dynamic content.</p>

        <div className="filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={selectedCategory === category ? 'active' : ''}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <section className="grid">
          {filteredProducts.map((product) => (
            <article className="card" key={product.id}>
              <h2>{product.name}</h2>
              <p>Category: {product.category}</p>
              <p>Price: Rs. {product.price}</p>
              <p className={product.inStock ? 'in-stock' : 'out-of-stock'}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
