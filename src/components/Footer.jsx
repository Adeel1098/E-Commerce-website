import React from 'react';
import { Zap, Globe, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-2xl font-bold text-brand-vibrant mb-6">
              <Zap className="fill-brand-vibrant" />
              <span>SmartShop</span>
            </div>
            <p className="text-slate-500 mb-6">
              Next-generation shopping experience powered by AI behavior analysis. Curated just for you.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:text-brand-vibrant transition-colors">
                <Twitter className="size-5" />
              </a>
              <a href="#" className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:text-brand-vibrant transition-colors">
                <Instagram className="size-5" />
              </a>
              <a href="#" className="p-2 bg-slate-100 rounded-lg text-slate-600 hover:text-brand-vibrant transition-colors">
                <Globe className="size-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6">Shop</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">Featured</a></li>
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">Discounts</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Support</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">Returns</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-6">Company</h4>
            <ul className="space-y-4 text-slate-500">
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-vibrant transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-100 text-center text-slate-400 text-sm">
          <p>© 2026 SmartShop AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
