import React from 'react';
import { Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ProductCard from './ProductCard';

const RecommendationSection = ({ title = "Recommended For You", subtitle = "Based on your activity and interests" }) => {
  const { getRecommendations } = useAppContext();
  const recommendedItems = getRecommendations();

  if (recommendedItems.length === 0) return null;

  return (
    <section className="py-12">
      <div className="flex items-center gap-2 mb-8">
        <div className="p-2 bg-brand-vibrant/10 rounded-lg text-brand-vibrant">
          <Sparkles className="size-6 fill-current" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          <p className="text-slate-500 text-sm">{subtitle}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {recommendedItems.map(product => (
          <ProductCard key={`${product.id}-rec`} product={product} />
        ))}
      </div>
    </section>
  );
};

export default RecommendationSection;
