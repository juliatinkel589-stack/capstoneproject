
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const savedCart = JSON.parse(
        localStorage.getItem('streamlistCart') || '[]'
      );

      const count = savedCart.reduce(
        (total, item) => total + Number(item.amount || 0),
        0
      );

      setCartCount(count);
    };

    updateCartCount();

    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  return (
    <nav className="navbar">
      <h2 className="logo">StreamList</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/movies">Movies</Link>
        <Link to="/subscriptions">Subscriptions</Link>
        <Link to="/cart">Cart ({cartCount})</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

export default Navbar;
