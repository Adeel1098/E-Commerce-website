import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, Search } from 'lucide-react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';

const Shop = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    let result = products;

    // Search Filter
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Sort
    if (sortOrder === 'low-high') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'high-low') {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [selectedCategory, sortOrder, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Explore Collection</h1>
          <p className="text-slate-500">Discover premium products tailored to your taste</p>
        </div>
        <div className="bg-white p-2 border border-slate-200 rounded-xl flex items-center text-sm font-medium">
          <span className="px-3 text-slate-400">Total Items:</span>
          <span className="bg-brand-vibrant text-white px-3 py-1 rounded-lg">{filteredProducts.length}</span>
        </div>
      </div>

      {/* Control Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 sticky top-20 z-40 bg-slate-50/95 backdrop-blur-sm py-4">
        {/* Search */}
        <div className="lg:col-span-2 relative">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-vibrant focus:border-brand-vibrant transition-all shadow-sm"
          />
          <Search className="absolute left-4 top-3.5 text-slate-400 size-5" />
        </div>

        {/* Category Select */}
        <div className="flex items-center gap-2">
          <div className="p-3 bg-white border border-slate-200 rounded-2xl">
            <Filter className="size-5 text-slate-500" />
          </div>
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-vibrant appearance-none shadow-sm font-medium"
          >
            <option value="All">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2">
          <div className="p-3 bg-white border border-slate-200 rounded-2xl">
            <SlidersHorizontal className="size-5 text-slate-500" />
          </div>
          <select 
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-vibrant appearance-none shadow-sm font-medium"
          >
            <option value="default">Sort by: Relevant</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
          <h3 className="text-xl font-bold text-slate-800 mb-2">No products found</h3>
          <p className="text-slate-500">Try adjusting your filters or search terms</p>
          <button 
            onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
            className="mt-6 px-6 py-2 bg-brand-vibrant text-white rounded-xl font-medium"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Shop;
