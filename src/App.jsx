import { useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  if (showProductList) {
    return <ProductList onHomeClick={() => setShowProductList(false)} />;
  }

  return (
    <div className="landing-page">
      <div className="background-image" aria-hidden="true" />
      <main className="landing-content">
        <h1>Paradise Nursery</h1>
        <p className="tagline">Where green finds its home.</p>
        <AboutUs />
        <button className="get-started-button" onClick={() => setShowProductList(true)}>
          Get Started
        </button>
      </main>
    </div>
  );
}

export default App;
