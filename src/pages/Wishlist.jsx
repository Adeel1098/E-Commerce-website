import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Search, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

const Wishlist = () => {
  const { wishlist } = useAppContext();

  if (wishlist.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
        <div className="p-4 bg-red-50 w-fit mx-auto rounded-full mb-6 text-red-400">
          <Heart className="size-12" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Wishlist is empty</h2>
        <p className="text-slate-500 mb-8 max-w-sm mx-auto">
          You haven't saved any items yet. Start exploring and save your favorites here.
        </p>
        <Link to="/shop" className="px-8 py-4 bg-brand-vibrant text-white font-bold rounded-2xl hover:bg-brand-accent transition-all inline-block">
          Discover Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">My Wishlist</h1>
        <p className="text-slate-500">You have {wishlist.length} items saved for later</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {wishlist.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-16 p-8 bg-slate-900 rounded-3xl text-white flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-2">Ready to checkout?</h2>
          <p className="text-slate-400">Move your favorites to the cart and complete your purchase.</p>
        </div>
        <Link to="/cart" className="px-8 py-4 bg-white text-slate-900 font-bold rounded-2xl hover:bg-brand-vibrant hover:text-white transition-all flex items-center gap-2">
          Go to Cart <ArrowRight className="size-5" />
        </Link>
      </div>
    </div>
  );
};

export default Wishlist;
