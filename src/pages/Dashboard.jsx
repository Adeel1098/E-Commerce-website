import React from 'react';
import { User, Package, Heart, History, LogOut, LayoutDashboard, Settings } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import RecommendationSection from '../components/RecommendationSection';

const Dashboard = () => {
  const { user, logout, orders, wishlist, recentlyViewed, interests } = useAppContext();

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">You are not logged in</h2>
        <Link to="/login" className="px-6 py-2 bg-brand-vibrant text-white rounded-lg">Login</Link>
      </div>
    );
  }

  // Get recently viewed products
  const recentProductsData = recentlyViewed
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  // Get Top Interested Category
  const topCategory = Object.entries(interests)
    .sort(([, a], [, b]) => b - a)[0]?.[0] || 'Modern Tech';

  return (
    <div className="space-y-8 pb-20">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8 justify-between">
        <div className="flex items-center gap-6">
          <div className="size-20 bg-brand-vibrant text-white rounded-2xl flex items-center justify-center text-3xl font-bold shadow-lg shadow-indigo-100">
            {user.name[0]}
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Hello, {user.name.split(' ')[0]}!</h1>
            <p className="text-slate-500">Welcome back to your personalized workspace</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors">
            <Settings className="size-5" />
          </button>
          <button 
            onClick={logout}
            className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 transition-colors"
          >
            <LogOut className="size-5" />
            Logout
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Nav */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 space-y-1">
            {[
              { icon: LayoutDashboard, label: 'Overview', active: true },
              { icon: Package, label: 'Orders', count: orders.length },
              { icon: Heart, label: 'Wishlist', count: wishlist.length },
              { icon: History, label: 'Activity Log' }
            ].map((item, i) => (
              <button 
                key={i}
                className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                  item.active ? 'bg-brand-vibrant text-white font-bold' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="size-5" />
                  <span>{item.label}</span>
                </div>
                {item.count !== undefined && (
                  <span className={`text-xs px-2 py-0.5 rounded-full ${item.active ? 'bg-white/20' : 'bg-slate-100'}`}>
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* AI Insights Card */}
          <div className="bg-brand-dark rounded-2xl p-6 text-white overflow-hidden relative">
            <div className="absolute -top-4 -right-4 size-24 bg-brand-vibrant/20 rounded-full blur-2xl" />
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">AI Insight</h4>
            <p className="text-lg leading-snug mb-4">
              It looks like you're interested in <span className="text-brand-vibrant font-bold">{topCategory}</span>.
            </p>
            <p className="text-slate-400 text-sm">
              We've updated your feed with products you might like.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-12">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { label: 'Total Orders', value: orders.length, color: 'bg-indigo-50 text-indigo-600' },
              { label: 'Wishlist Items', value: wishlist.length, color: 'bg-red-50 text-red-600' },
              { label: 'Categories Seen', value: Object.keys(interests).length, color: 'bg-emerald-50 text-emerald-600' }
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
                <p className={`text-3xl font-extrabold ${stat.color.split(' ')[1]}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Personalized Section */}
          <RecommendationSection 
            title="Exclusively For You" 
            subtitle="Trained on your browsing behavior and shopping patterns" 
          />

          {/* Activity Section */}
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <History className="size-5 text-brand-vibrant" />
              Recent Activity
            </h3>
            {recentProductsData.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {recentProductsData.slice(0, 3).map(product => (
                  <ProductCard key={`${product.id}-dash`} product={product} />
                ))}
              </div>
            ) : (
              <div className="p-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-center">
                <p className="text-slate-500">No activity recorded yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
