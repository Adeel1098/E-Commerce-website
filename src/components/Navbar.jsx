import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Zap } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const { cart, wishlist, user } = useAppContext();
  const navigate = useNavigate();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-brand-vibrant">
          <Zap className="fill-brand-vibrant" />
          <span>SmartShop</span>
        </Link>

        {/* Search Bar - Hidden on Mobile */}
        <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full focus:ring-2 focus:ring-brand-vibrant transition-all"
          />
          <Search className="absolute left-3 top-2.5 text-slate-400 size-5" />
        </div>

        {/* Action Icons */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Link to="/shop" className="text-slate-600 hover:text-brand-vibrant transition-colors px-2 py-1 font-medium">
            Shop
          </Link>

          <Link to="/wishlist" className="relative p-2 text-slate-600 hover:text-brand-vibrant transition-colors">
            <Heart className="size-6" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 bg-brand-accent text-white text-[10px] size-4 flex items-center justify-center rounded-full">
                {wishlist.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative p-2 text-slate-600 hover:text-brand-vibrant transition-colors">
            <ShoppingCart className="size-6" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-brand-vibrant text-white text-[10px] size-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          <Link 
            to={user ? "/dashboard" : "/login"} 
            className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
          >
            <User className="size-5 text-slate-600" />
            <span className="hidden sm:inline text-sm font-medium text-slate-700">
              {user ? user.name.split(' ')[0] : 'Login'}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
