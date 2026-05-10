import React, { createContext, useContext, useState, useEffect } from 'react';
import { products } from '../data/products';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // State Initialization from LocalStorage
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')) || null);
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart')) || []);
  const [wishlist, setWishlist] = useState(() => JSON.parse(localStorage.getItem('wishlist')) || []);
  const [recentlyViewed, setRecentlyViewed] = useState(() => JSON.parse(localStorage.getItem('recent')) || []);
  const [interests, setInterests] = useState(() => JSON.parse(localStorage.getItem('interests')) || {});
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('orders')) || []);

  // Persist to LocalStorage
  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('recent', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem('interests', JSON.stringify(interests));
  }, [interests]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // Behavior Tracking Logic
  const trackInteraction = (productId, category, type = 'view') => {
    // Update Interests Weight
    const weights = { view: 1, wishlist: 3, cart: 5 };
    const score = weights[type] || 1;
    
    setInterests(prev => ({
      ...prev,
      [category]: (prev[category] || 0) + score
    }));

    // Update Recently Viewed (Max 8 items)
    if (type === 'view') {
      setRecentlyViewed(prev => {
        const filtered = prev.filter(id => id !== productId);
        return [productId, ...filtered].slice(0, 8);
      });
    }
  };

  // Cart Functions
  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    trackInteraction(product.id, product.category, 'cart');
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  // Wishlist Functions
  const toggleWishlist = (product) => {
    const isWishlisted = wishlist.find(item => item.id === product.id);
    if (isWishlisted) {
      setWishlist(prev => prev.filter(item => item.id !== product.id));
    } else {
      setWishlist(prev => [...prev, product]);
      trackInteraction(product.id, product.category, 'wishlist');
    }
  };

  // Smart Recommendations Logic
  const getRecommendations = () => {
    // Sort interests by score
    const topCategories = Object.entries(interests)
      .sort(([, a], [, b]) => b - a)
      .map(([cat]) => cat);

    if (topCategories.length === 0) {
      // Return random/featured if no behavior yet
      return products.slice(0, 4);
    }

    // Filter products matching top categories, excluding those already in cart/wishlist
    const recommended = products.filter(p => 
      topCategories.includes(p.category) && 
      !cart.find(c => c.id === p.id) && 
      !wishlist.find(w => w.id === p.id)
    );

    // If not enough recommended items, add some from other categories
    if (recommended.length < 4) {
      const others = products.filter(p => !recommended.find(r => r.id === p.id));
      return [...recommended, ...others].slice(0, 6);
    }

    return recommended.slice(0, 6);
  };

  const clearCart = () => setCart([]);

  const placeOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      items: [...cart],
      total: cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
      date: new Date().toISOString(),
      ...orderData
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
  };

  const login = (userData) => setUser(userData);
  const logout = () => {
    setUser(null);
    localStorage.clear(); // Resets everything for demo purposes
    window.location.reload();
  };

  return (
    <AppContext.Provider value={{
      user, cart, wishlist, recentlyViewed, interests, orders,
      addToCart, removeFromCart, updateQuantity, toggleWishlist,
      trackInteraction, getRecommendations, placeOrder, login, logout
    }}>
      {children}
    </AppContext.Provider>
  );
};
