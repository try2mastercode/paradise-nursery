import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartItems, selectTotalQuantity } from './CartSlice.jsx';
import CartItem from './CartItem.jsx';
import './ProductList.css';

const image = (file) => `${import.meta.env.BASE_URL}plants/${file}.svg`;

const plantCategories = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: image('snake-plant'), cost: 15, description: 'Upright leaves that cope with low light.' },
      { name: 'Spider Plant', image: image('spider-plant'), cost: 12, description: 'Arching striped leaves and baby offshoots.' },
      { name: 'Peace Lily', image: image('peace-lily'), cost: 18, description: 'White blooms and glossy green leaves.' },
      { name: 'Boston Fern', image: image('boston-fern'), cost: 20, description: 'Soft fronds that love a humid bathroom.' },
      { name: 'Rubber Plant', image: image('rubber-plant'), cost: 22, description: 'Broad, deep green leaves that shine.' },
      { name: 'Areca Palm', image: image('areca-palm'), cost: 28, description: 'Feathery fronds for a bright corner.' },
    ],
  },
  {
    category: 'Aromatic Plants',
    plants: [
      { name: 'Lavender', image: image('lavender'), cost: 16, description: 'Calming scent and purple spikes.' },
      { name: 'Jasmine', image: image('jasmine'), cost: 19, description: 'Small white flowers with a sweet scent.' },
      { name: 'Rosemary', image: image('rosemary'), cost: 11, description: 'A woody kitchen herb for a sunny sill.' },
      { name: 'Mint', image: image('mint'), cost: 9, description: 'Fast growing and fresh for tea.' },
      { name: 'Lemon Balm', image: image('lemon-balm'), cost: 10, description: 'Lemon scented leaves that spread happily.' },
      { name: 'Scented Geranium', image: image('scented-geranium'), cost: 14, description: 'Ruffled leaves that smell of rose.' },
    ],
  },
  {
    category: 'Easy Care Plants',
    plants: [
      { name: 'Aloe Vera', image: image('aloe-vera'), cost: 13, description: 'Thick leaves with a soothing gel.' },
      { name: 'ZZ Plant', image: image('zz-plant'), cost: 24, description: 'Waxy leaves that shrug off dry weeks.' },
      { name: 'Golden Pothos', image: image('golden-pothos'), cost: 12, description: 'A trailing vine that grows almost anywhere.' },
      { name: 'Jade Plant', image: image('jade-plant'), cost: 17, description: 'A tiny tree with plump round leaves.' },
      { name: 'Haworthia', image: image('haworthia'), cost: 8, description: 'A small striped rosette for desks.' },
      { name: 'Echeveria', image: image('echeveria'), cost: 7, description: 'A blue green succulent that likes sun.' },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectTotalQuantity);

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem({ name: plant.name, image: plant.image, cost: plant.cost }));
  };

  const goTo = (action) => (event) => {
    event.preventDefault();
    action();
    window.scrollTo(0, 0);
  };

  return (
    <div>
      <header className="navbar">
        <a href="#home" className="brand" onClick={goTo(onHomeClick)}>
          <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
            <path d="M6 46V22a18 18 0 0 1 36 0v24z" fill="#eef4ef" />
            <path d="M24 40V20M24 30c-8 0-11-5-11-11 8 0 11 5 11 11zm0-6c7 0 10-4 10-10-7 0-10 4-10 10z" stroke="#1f4d3a" strokeWidth="2.5" fill="#5e7f4a" />
          </svg>
          <span>
            <span className="brand-name">Paradise Nursery</span>
            <span className="brand-tagline">Where green finds its home.</span>
          </span>
        </a>
        <nav aria-label="Main">
          <a href="#home" onClick={goTo(onHomeClick)}>Home</a>
          <a href="#plants" aria-current={showCart ? undefined : 'page'} onClick={goTo(() => setShowCart(false))}>Plants</a>
          <a href="#cart" className="cart-link" aria-current={showCart ? 'page' : undefined} onClick={goTo(() => setShowCart(true))}>
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M3 4h2l2.4 11h10.2L20 7H6" />
              <circle cx="9" cy="19.5" r="1.5" />
              <circle cx="17" cy="19.5" r="1.5" />
            </svg>
            <span>Cart</span>
            <span className="cart-count" data-testid="cart-count">{totalQuantity}</span>
          </a>
        </nav>
      </header>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <main className="product-page">
          {plantCategories.map(({ category, plants }) => (
            <section key={category} className="category">
              <h2>{category}</h2>
              <ul className="product-grid">
                {plants.map((plant) => (
                  <li key={plant.name} className="product-card">
                    <img className="product-image" src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p className="product-price">${plant.cost}</p>
                    <p className="product-description">{plant.description}</p>
                    <button
                      className="product-button"
                      disabled={isInCart(plant.name)}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </main>
      )}
    </div>
  );
}

export default ProductList;
