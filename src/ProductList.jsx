import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

// 6 plantes réparties en 3 catégories
const plantsData = [
  { category: "Plantes Purificatrices", id: 1, name: "Snake Plant", cost: 15, image: "https://images.unsplash.com/photo-1628170333796-261bd7185df1?auto=format&fit=crop&w=300" },
  { category: "Plantes Purificatrices", id: 2, name: "Spider Plant", cost: 12, image: "https://images.unsplash.com/photo-1616850893335-51581e285a22?auto=format&fit=crop&w=300" },
  { category: "Plantes Grasses", id: 3, name: "Aloe Vera", cost: 10, image: "https://images.unsplash.com/photo-1596547609652-9fc5d8d42e4b?auto=format&fit=crop&w=300" },
  { category: "Plantes Grasses", id: 4, name: "Echeveria", cost: 8, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=300" },
  { category: "Fougères", id: 5, name: "Boston Fern", cost: 18, image: "https://images.unsplash.com/photo-1623880313824-74c760cdb90a?auto=format&fit=crop&w=300" },
  { category: "Fougères", id: 6, name: "Maidenhair Fern", cost: 20, image: "https://images.unsplash.com/photo-1632207191834-f860d5dd70c6?auto=format&fit=crop&w=300" }
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  // Vérifie si la plante est déjà dans le panier pour désactiver le bouton
  const isAdded = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  // Regroupe les plantes par catégorie
  const groupedPlants = plantsData.reduce((acc, plant) => {
    (acc[plant.category] = acc[plant.category] || []).push(plant);
    return acc;
  }, {});

  return (
    <div style={{ padding: '20px 40px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Nos Plantes d'Intérieur</h2>
      
      {Object.keys(groupedPlants).map((category) => (
        <div key={category}>
          <h3 style={{ borderBottom: '2px solid #4CAF50', paddingBottom: '10px' }}>{category}</h3>
          <div className="product-grid">
            {groupedPlants[category].map((plant) => (
              <div className="product-card" key={plant.id}>
                <img src={plant.image} alt={plant.name} className="product-image" />
                <h4>{plant.name}</h4>
                <p style={{ fontSize: '1.2rem', color: '#333' }}>{plant.cost} €</p>
                <button
                  className="add-btn"
                  onClick={() => handleAddToCart(plant)}
                  disabled={isAdded(plant.name)}
                  style={{ 
                    backgroundColor: isAdded(plant.name) ? '#ccc' : '#4CAF50', 
                    color: isAdded(plant.name) ? '#666' : 'white' 
                  }}
                >
                  {isAdded(plant.name) ? "Ajouté au panier" : "Ajouter au panier"}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;