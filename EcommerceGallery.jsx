import React, { useState } from 'react';
import { 
  ShoppingCart, Heart, Star, X, Plus, Minus, ChevronLeft, 
  ChevronRight, Search, Filter, Grid, List, Truck, Shield, RotateCcw
} from 'lucide-react';

const EcommerceGallery = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 120,
      rating: 4,
      images: ['https://images.unsplash.com/photo-1510074377623-8cf13fb86c08'],
      colors: ['Black', 'White', 'Blue'],
      sizes: ['S', 'M', 'L'],
      category: 'Electronics',
    },
    {
      id: 2,
      name: 'Running Shoes',
      price: 90,
      rating: 5,
      images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff'],
      colors: ['Red', 'Gray'],
      sizes: ['7', '8', '9', '10'],
      category: 'Sports',
    },
  ]);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const openModal = (product) => {
    setSelectedProduct(product);
    setCurrentImageIndex(0);
    setQuantity(1);
    setSelectedColor(product.colors[0]);
    setSelectedSize(product.sizes[0]);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setCurrentImageIndex(0);
  };

  const addToCart = (product) => {
    setCart([...cart, { ...product, quantity, selectedColor, selectedSize }]);
    alert(`${product.name} added to cart!`);
  };

  const toggleWishlist = (id) => {
    setWishlist(wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id]);
  };

  const renderStars = (rating) =>
    Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={16} color={i < rating ? '#fbbf24' : '#d1d5db'} fill={i < rating ? '#fbbf24' : 'none'} />
    ));

  return (
    <div style={styles.app}>
      <h1 style={styles.header}>🛍️ Product Gallery</h1>

      <div style={styles.grid}>
        {products.map((p) => (
          <div key={p.id} style={styles.card}>
            <img src={p.images[0]} alt={p.name} style={styles.image} onClick={() => openModal(p)} />
            <div style={styles.cardBody}>
              <h3 style={styles.name}>{p.name}</h3>
              <div style={styles.rating}>{renderStars(p.rating)}</div>
              <p style={styles.price}>${p.price}</p>
              <div style={styles.cardActions}>
                <button onClick={() => addToCart(p)} style={styles.cartBtn}>
                  <ShoppingCart size={16} /> Add to Cart
                </button>
                <button onClick={() => toggleWishlist(p.id)} style={styles.wishBtn}>
                  <Heart size={16} fill={wishlist.includes(p.id) ? 'red' : 'none'} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <button style={styles.closeBtn} onClick={closeModal}>
              <X size={20} />
            </button>
            <img
              src={selectedProduct.images[currentImageIndex]}
              alt={selectedProduct.name}
              style={styles.modalImg}
            />
            <h2>{selectedProduct.name}</h2>
            <p>${selectedProduct.price}</p>
            <button
              style={styles.cartBtn}
              onClick={() => addToCart(selectedProduct)}
            >
              <ShoppingCart size={16} /> Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  app: { minHeight: '100vh', background: '#f9fafb', padding: '30px' },
  header: { fontSize: '26px', marginBottom: '20px', color: '#374151' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
  },
  card: {
    background: '#fff',
    borderRadius: '12px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    transition: 'transform 0.2s',
  },
  image: { width: '100%', height: '200px', objectFit: 'cover', cursor: 'pointer' },
  cardBody: { padding: '15px' },
  name: { fontSize: '18px', fontWeight: 600 },
  price: { color: '#111827', fontWeight: 'bold', marginTop: '5px' },
  rating: { display: 'flex', gap: '2px', marginTop: '5px' },
  cardActions: { display: 'flex', gap: '10px', marginTop: '10px' },
  cartBtn: {
    flex: 1,
    background: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '8px',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
  },
  wishBtn: {
    background: '#f3f4f6',
    border: 'none',
    borderRadius: '8px',
    width: '40px',
    height: '40px',
    cursor: 'pointer',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    background: 'white',
    borderRadius: '10px',
    padding: '20px',
    width: '400px',
    textAlign: 'center',
    position: 'relative',
  },
  modalImg: { width: '100%', borderRadius: '10px', marginBottom: '10px' },
  closeBtn: {
    position: 'absolute',
    top: '10px',
    right: '10px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
  },
};

export default EcommerceGallery;
