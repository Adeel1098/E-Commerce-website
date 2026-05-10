import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart as CartIcon, CreditCard } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, placeOrder } = useAppContext();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    placeOrder({ status: 'completed' });
    navigate('/dashboard');
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
        <div className="p-4 bg-slate-50 w-fit mx-auto rounded-full mb-6">
          <CartIcon className="size-12 text-slate-300" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 max-w-sm mx-auto">
          Look like you haven't added anything to your cart yet. Explore our shop to find something you'll love.
        </p>
        <Link to="/shop" className="px-8 py-4 bg-brand-vibrant text-white font-bold rounded-2xl hover:bg-brand-accent transition-all inline-block">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-900">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm"
              >
                <div className="size-24 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-grow min-w-0">
                  <Link to={`/product/${item.id}`} className="font-bold text-slate-900 hover:text-brand-vibrant transition-colors truncate block">
                    {item.name}
                  </Link>
                  <p className="text-brand-vibrant font-bold mt-1">${item.price.toFixed(2)}</p>
                  
                  <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-lg">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 hover:bg-white rounded-md transition-colors"
                      >
                        <Minus className="size-4" />
                      </button>
                      <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 hover:bg-white rounded-md transition-colors"
                      >
                        <Plus className="size-4" />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-400 hover:text-red-500 transition-colors p-2"
                    >
                      <Trash2 className="size-5" />
                    </button>
                  </div>
                </div>

                <div className="text-right hidden sm:block">
                  <p className="text-lg font-bold text-slate-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-8 border border-slate-200 sticky top-24 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span className="text-slate-900 font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Shipping</span>
                <span className="text-emerald-500 font-medium">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="pt-4 border-t border-slate-100 flex justify-between">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-extrabold text-brand-vibrant">${total.toFixed(2)}</span>
              </div>
            </div>

            <button 
              onClick={handleCheckout}
              className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-brand-vibrant transition-all flex items-center justify-center gap-3 active:scale-95 shadow-lg shadow-slate-200"
            >
              <CreditCard className="size-5" />
              Checkout Now
            </button>

            <Link to="/shop" className="flex items-center justify-center gap-2 text-slate-500 hover:text-brand-vibrant transition-colors mt-6 font-medium text-sm">
              Continue Shopping <ArrowRight className="size-4" />
            </Link>

            {shipping > 0 && (
              <div className="mt-8 p-4 bg-indigo-50 rounded-xl flex items-center gap-3 border border-indigo-100">
                <div className="size-2 bg-indigo-500 rounded-full animate-pulse" />
                <p className="text-xs text-indigo-700 font-medium">
                  Add <span className="font-bold">${(150 - subtotal).toFixed(2)}</span> more for Free Shipping
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
