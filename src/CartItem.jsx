import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  removeItem,
  selectCartItems,
  selectTotalAmount,
  selectTotalQuantity,
  updateQuantity,
} from './CartSlice.jsx';
import './CartItem.css';

function CartItem({ onContinueShopping }) {
  const cartItems = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectTotalQuantity);
  const totalAmount = useSelector(selectTotalAmount);
  const dispatch = useDispatch();
  const [checkoutMessage, setCheckoutMessage] = useState('');

  const calculateTotalCost = (item) => item.cost * item.quantity;

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  return (
    <main className="cart-page">
      <h2>Shopping Cart</h2>

      <div className="cart-summary">
        <p>
          Total plants: <strong data-testid="total-plants">{totalQuantity}</strong>
        </p>
        <p>
          Total cart amount: <strong data-testid="total-amount">${totalAmount}</strong>
        </p>
      </div>

      {cartItems.length === 0 && (
        <p className="cart-empty">Your cart is empty. Pick a plant to get started.</p>
      )}

      <ul className="cart-list">
        {cartItems.map((item) => (
          <li key={item.name} className="cart-item">
            <img className="cart-item-image" src={item.image} alt={item.name} />
            <div>
              <h3>{item.name}</h3>
              <p>Unit price: ${item.cost}</p>
              <div className="quantity">
                <button aria-label={`Decrease ${item.name} quantity`} onClick={() => handleDecrement(item)}>
                  −
                </button>
                <span data-testid="quantity">{item.quantity}</span>
                <button aria-label={`Increase ${item.name} quantity`} onClick={() => handleIncrement(item)}>
                  +
                </button>
              </div>
            </div>
            <div className="cart-item-end">
              <p>
                Subtotal: <strong data-testid="subtotal">${calculateTotalCost(item)}</strong>
              </p>
              <button className="delete-button" onClick={() => handleRemove(item)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="cart-actions">
        <button className="continue-button" onClick={onContinueShopping}>
          Continue Shopping
        </button>
        <button className="checkout-button" onClick={() => setCheckoutMessage('Checkout is Coming Soon.')}>
          Checkout
        </button>
      </div>
      <p className="checkout-message" role="status">{checkoutMessage}</p>
    </main>
  );
}

export default CartItem;
