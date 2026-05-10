import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, UserPlus, Zap } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ name: name || email.split('@')[0], email });
    navigate('/dashboard');
  };

  return (
    <div className="max-w-md mx-auto py-20">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl">
        <div className="text-center mb-10">
          <div className="size-16 bg-brand-vibrant/10 text-brand-vibrant rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Zap className="size-8 fill-current" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            {isLogin ? 'Welcome Back!' : 'Create Account'}
          </h1>
          <p className="text-slate-500 mt-2">
            {isLogin ? 'Log in to access your personalized feed' : 'Join us to get the best recommendations'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-vibrant focus:border-brand-vibrant transition-all"
                placeholder="John Doe"
              />
            </div>
          )}
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-vibrant focus:border-brand-vibrant transition-all"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
            <input
              type="password"
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-vibrant focus:border-brand-vibrant transition-all"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-brand-vibrant transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            {isLogin ? <LogIn className="size-5" /> : <UserPlus className="size-5" />}
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-slate-500">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-brand-vibrant font-bold hover:underline"
          >
            {isLogin ? 'Create one now' : 'Log in here'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
