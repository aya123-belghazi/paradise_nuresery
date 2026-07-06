import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import './App.css';

// Barre de navigation (s'affiche sur Produits et Panier, mais pas sur l'Accueil)
function Navbar() {
  const location = useLocation();
  const cartItems = useSelector((state) => state.cart.items);
  
  // Calcule le nombre total d'articles de façon dynamique
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  if (location.pathname === '/') return null;

  return (
    <nav className="navbar">
      <div>
        <Link to="/">Accueil</Link>
        <Link to="/products">Plantes</Link>
      </div>
      <div>
        <Link to="/cart" style={{ fontSize: '1.2rem' }}>
          🛒 Panier <span style={{ backgroundColor: 'red', borderRadius: '50%', padding: '2px 8px' }}>{totalItems}</span>
        </Link>
      </div>
    </nav>
  );
}

// Page d'atterrissage
function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <AboutUs />
        <Link to="/products" className="get-started-btn">Commencer</Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>
    </Router>
  );
}

export default App;