import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, ArrowLeft, Star, ShieldCheck, Truck, RefreshCcw } from 'lucide-react';
import { products } from '../data/products';
import { useAppContext } from '../context/AppContext';
import RecommendationSection from '../components/RecommendationSection';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, wishlist, trackInteraction } = useAppContext();
  
  const product = products.find(p => p.id === parseInt(id));
  const isWishlisted = wishlist.find(item => item.id === product?.id);

  const handleImageError = (e) => {
    e.target.src = "https://images.unsplash.com/photo-1560393464-5c69a73c5770?w=800&q=80";
  };

  useEffect(() => {
    if (product) {
      trackInteraction(product.id, product.category, 'view');
      window.scrollTo(0, 0);
    }
  }, [id, product]);

  if (!product) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold">Product not found</h2>
      <Link to="/shop" className="text-brand-vibrant hover:underline mt-4 inline-block">Back to Shop</Link>
    </div>
  );

  return (
    <div className="space-y-12 pb-20">
      <Link to="/shop" className="flex items-center gap-2 text-slate-500 hover:text-brand-vibrant transition-colors mb-8 group">
        <ArrowLeft className="size-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Back to Shop</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200">
          <img 
            src={product.image} 
            alt={product.name} 
            onError={handleImageError}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div>
            <span className="px-3 py-1 bg-brand-vibrant/10 text-brand-vibrant text-sm font-bold rounded-lg uppercase tracking-wider">
              {product.category}
            </span>
            <h1 className="text-4xl font-extrabold text-slate-900 mt-4 mb-2">{product.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-amber-500 font-bold">
                <Star className="size-5 fill-current" />
                <span>{product.rating}</span>
              </div>
              <span className="text-slate-400">|</span>
              <span className="text-slate-500 font-medium">120+ Reviews</span>
              <span className="text-slate-400">|</span>
              <span className={`font-semibold ${product.stock > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
              </span>
            </div>
          </div>

          <p className="text-2xl font-bold text-brand-dark">${product.price.toFixed(2)}</p>

          <p className="text-slate-600 leading-relaxed text-lg pb-4 border-b border-slate-100">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-brand-vibrant transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <ShoppingCart className="size-5" />
              Add to Cart
            </button>
            <button 
              onClick={() => toggleWishlist(product)}
              className={`px-8 py-4 rounded-2xl border font-bold flex items-center justify-center gap-2 transition-all active:scale-95 ${
                isWishlisted 
                  ? 'bg-red-50 border-red-200 text-red-500' 
                  : 'bg-white border-slate-200 text-slate-700 hover:border-red-200 hover:text-red-500'
              }`}
            >
              <Heart className={`size-5 ${isWishlisted ? 'fill-current' : ''}`} />
              {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
            </button>
          </div>

          {/* Value Props */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-8">
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <Truck className="size-6 text-brand-vibrant" />
              <div className="text-sm">
                <p className="font-bold text-slate-800">Free Express Delivery</p>
                <p className="text-slate-500">2-3 business days</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <RefreshCcw className="size-6 text-brand-accent" />
              <div className="text-sm">
                <p className="font-bold text-slate-800">Easy Returns</p>
                <p className="text-slate-500">Within 30 days</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-12 border-t border-slate-200">
        <RecommendationSection 
          title="Similar Products" 
          subtitle={`Popular items in ${product.category}`} 
        />
      </div>
    </div>
  );
};

export default ProductDetail;
