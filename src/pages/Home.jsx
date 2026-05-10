import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import RecommendationSection from '../components/RecommendationSection';
import { useAppContext } from '../context/AppContext';

const Home = () => {
  const { recentlyViewed } = useAppContext();
  
  // Get recently viewed products from IDs
  const recentProductsData = recentlyViewed
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[500px] rounded-3xl overflow-hidden bg-brand-dark flex items-center">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80" 
            className="w-full h-full object-cover" 
            alt="Hero Background"
          />
        </div>
        <div className="relative z-10 px-8 md:px-16 max-w-2xl text-white">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 bg-brand-vibrant/20 border border-brand-vibrant/30 rounded-full text-brand-vibrant font-semibold text-sm mb-6">
              NEW SEASON ARRIVALS
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
              Curated Style, <br />
              <span className="text-brand-vibrant">Personalized</span> for You
            </h1>
            <p className="text-slate-300 text-lg mb-8">
              Experience the next generation of e-commerce. Our smart engine learns your style to bring you the things you'll love most.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="px-8 py-4 bg-brand-vibrant hover:bg-brand-accent text-white font-bold rounded-xl transition-all flex items-center gap-2">
                Shop Collection <ArrowRight className="size-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y border-slate-200">
        {[
          { icon: Truck, title: "Free Shipping", desc: "On all orders over $150" },
          { icon: ShieldCheck, title: "Secure Payment", desc: "100% secure checkout process" },
          { icon: ShoppingBag, title: "Easy Returns", desc: "30-day effortless return policy" }
        ].map((f, i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="p-3 bg-slate-100 rounded-2xl text-brand-vibrant">
              <f.icon className="size-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-800">{f.title}</h4>
              <p className="text-sm text-slate-500">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Recommendations */}
      <RecommendationSection />

      {/* Recently Viewed */}
      {recentProductsData.length > 0 && (
        <section className="py-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Recently Viewed</h2>
            <p className="text-slate-500 text-sm">Pick up where you left off</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {recentProductsData.slice(0, 6).map(product => (
              <ProductCard key={`${product.id}-recent`} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Featured Grid */}
      <section className="py-12">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Products</h2>
            <p className="text-slate-500 text-sm">Top picks from our curated collection</p>
          </div>
          <Link to="/shop" className="text-brand-vibrant font-semibold flex items-center gap-1 hover:underline">
            View All <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
