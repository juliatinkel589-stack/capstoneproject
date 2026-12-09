
import { useState } from 'react';
import products from '../Data';

function Subscriptions() {
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem('streamlistCart') || '[]');
  });

  const [warning, setWarning] = useState('');

const subscriptions = products.filter(
  (item) => item.category === 'subscription'
);

const accessories = products.filter(
  (item) => item.category === 'accessory'
);

 
  const addToCart = (product) => {
    const existingSubscription = cart.find(
      (item) => item.category === 'subscription'
    );

    if (
      product.category === 'subscription' &&
      existingSubscription
    ) {
      setWarning('You can only add one subscription at a time.');
      return;
    }

    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    let updatedCart;

    if (existingItem) {
      updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, amount: item.amount + 1 }
          : item
      );
    } else {
      updatedCart = [
        ...cart,
        { ...product, amount: 1 }
      ];
    }

    setCart(updatedCart);
    localStorage.setItem('streamlistCart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cartUpdated'));

    setWarning(`${product.name} added to your cart!`);
  };

  return (
    <div className="home-container">
      <h1>StreamList Subscriptions</h1>
      <p>Choose the subscription that works best for you.</p>

      {warning && <p className="cart-warning">{warning}</p>}

      <div className="subscription-list">
        {subscriptions.map((product) => (
          <div className="subscription-card" key={product.id}>
            {product.image && (
  <img
    src={product.image}
    alt={product.name}
    className="product-image"
  />
)}
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>${product.price.toFixed(2)}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
            <h2>EZTech Accessories</h2>

      <div className="subscription-list">
      {accessories.map((product) => (
  <div className="subscription-card" key={product.id}>

    {product.image && (
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />
    )}

    <h3>{product.name}</h3>
    <p>{product.description}</p>
    <p>${product.price.toFixed(2)}</p>

    <button onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  </div>
))}
      </div>
    </div>
  );
}

export default Subscriptions;
