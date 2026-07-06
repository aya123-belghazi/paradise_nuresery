import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { Link } from 'react-router-dom';

function CartItem() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  // Le coût total de tous les articles du panier
  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + item.cost * item.quantity, 0);
  };

  // Le nombre total de plantes dans le panier
  const calculateTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>Votre Panier</h2>
      
      <div style={{ backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <p style={{ fontSize: '1.2rem', margin: '5px 0' }}>Total d'articles : <strong>{calculateTotalItems()}</strong></p>
        <p style={{ fontSize: '1.5rem', margin: '5px 0', color: '#4CAF50' }}>Coût total : <strong>{calculateTotalAmount()} €</strong></p>
      </div>

      <div>
        {cartItems.length === 0 ? (
          <p>Votre panier est vide.</p>
        ) : (
          cartItems.map((item) => (
            <div key={item.name} style={{ display: 'flex', alignItems: 'center', marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #eee' }}>
              <img src={item.image} alt={item.name} style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px', marginRight: '20px' }} />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 10px 0' }}>{item.name}</h3>
                <p style={{ margin: '5px 0' }}>Prix unitaire : {item.cost} €</p>
                <p style={{ margin: '5px 0', fontWeight: 'bold' }}>Total pour cet article : {item.cost * item.quantity} €</p>
                
                <div style={{ display: 'flex', alignItems: 'center', marginTop: '10px' }}>
                  <button onClick={() => handleDecrement(item)} style={{ padding: '5px 15px', fontSize: '1.2rem', cursor: 'pointer' }}>-</button>
                  <span style={{ margin: '0 15px', fontSize: '1.2rem' }}>{item.quantity}</span>
                  <button onClick={() => handleIncrement(item)} style={{ padding: '5px 15px', fontSize: '1.2rem', cursor: 'pointer' }}>+</button>
                  
                  <button 
                    onClick={() => handleRemove(item)} 
                    style={{ marginLeft: 'auto', padding: '8px 15px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '30px' }}>
        <Link to="/products">
          <button style={{ padding: '15px 20px', backgroundColor: '#333', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '1rem' }}>
            Continuer mes achats
          </button>
        </Link>
        <button 
          onClick={() => alert('Coming Soon')} 
          style={{ padding: '15px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '1rem', fontWeight: 'bold' }}
        >
          Passer à la caisse
        </button>
      </div>
    </div>
  );
}

export default CartItem;