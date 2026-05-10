import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, wishlist, trackInteraction } = useAppContext();
  
  const isWishlisted = wishlist.find(item => item.id === product.id);

  const handleImageError = (e) => {
    e.target.src = "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800&q=80"; // Neutral tech/product placeholder
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
    >
      {/* Image Section */}
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name}
          onError={handleImageError}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <Link 
            to={`/product/${product.id}`}
            onClick={() => trackInteraction(product.id, product.category, 'view')}
            className="p-3 bg-white rounded-full text-slate-800 hover:bg-brand-vibrant hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300"
          >
            <Eye className="size-5" />
          </Link>
          <button 
            onClick={() => addToCart(product)}
            className="p-3 bg-white rounded-full text-slate-800 hover:bg-brand-vibrant hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75"
          >
            <ShoppingCart className="size-5" />
          </button>
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={() => toggleWishlist(product)}
          className={`absolute top-4 right-4 p-2.5 rounded-full transition-all duration-300 ${
            isWishlisted ? 'bg-red-50 text-red-500' : 'bg-white/80 backdrop-blur-md text-slate-400 hover:text-red-500'
          }`}
        >
          <Heart className={`size-5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content Section */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-brand-vibrant uppercase tracking-wider">{product.category}</span>
          <div className="flex items-center gap-1 text-sm font-medium text-amber-500">
            <Star className="size-4 fill-current" />
            <span>{product.rating}</span>
          </div>
        </div>
        
        <Link 
          to={`/product/${product.id}`}
          onClick={() => trackInteraction(product.id, product.category, 'view')}
          className="block group-hover:text-brand-vibrant transition-colors"
        >
          <h3 className="font-semibold text-slate-800 truncate mb-1">{product.name}</h3>
        </Link>
        
        <p className="text-sm text-slate-500 line-clamp-2 mb-4 h-10">{product.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-slate-900">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => addToCart(product)}
            className="px-4 py-2 bg-slate-900 text-white text-sm font-medium rounded-lg hover:bg-brand-vibrant transition-colors active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
