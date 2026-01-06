import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../features/products/productSlice';
import ProductCard from '../components/ProductCard';
import { 
  ArrowRight, 
  Trophy, 
  Dumbbell, 
  Target, 
  Activity, 
  ShieldCheck, 
  Truck, 
  Clock,
  Medal,
  Mail
} from 'lucide-react';
import Swal from 'sweetalert2';

const Home = () => {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  const featuredProducts = items.slice(0, 4);

  const categories = [
    { name: 'Cricket', icon: <Target className="h-8 w-8" />, desc: 'Bats, Balls & Gear' },
    { name: 'Football', icon: <Activity className="h-8 w-8" />, desc: 'Boots, Jerseys & More' },
    { name: 'Badminton', icon: <Trophy className="h-8 w-8" />, desc: 'Rackets & Shuttlecocks' },
    { name: 'Gym & Fitness', icon: <Dumbbell className="h-8 w-8" />, desc: 'Weights & Accessories' },
  ];

  const features = [
    { title: 'Premium Quality', icon: <Medal className="h-6 w-6" />, desc: 'Certified authentic equipment' },
    { title: 'Fast Delivery', icon: <Truck className="h-6 w-6" />, desc: 'Express shipping across India' },
    { title: 'Secure Payment', icon: <ShieldCheck className="h-6 w-6" />, desc: '100% secure transactions' },
    { title: '24/7 Support', icon: <Clock className="h-6 w-6" />, desc: 'Dedicated customer service' },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Email',
        text: 'Please enter a valid email address.',
        background: '#064e3b',
        color: '#ffffff',
        confirmButtonColor: '#f59e0b'
      });
      return;
    }
    Swal.fire({
      icon: 'success',
      title: 'successfully joined 2-nine community!',
      background: '#064e3b',
      color: '#ffffff',
      confirmButtonColor: '#f59e0b'
    });
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Hero Section */}
      <div className="relative bg-emerald-900 overflow-hidden pt-24 md:pt-28">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80" 
            alt="Sports Background" 
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-emerald-900/70 to-emerald-900/60"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="md:w-2/3 lg:w-1/2">
            {/* <div className=""> */}
              {/* <div className="relative h-20 w-20 md:h-24 md:w-24 rounded-full p-[3px] bg-gradient-to-br from-amber-300/40 to-emerald-900/10 shadow-xl">
                <img
                  src="/brand.png"
                  alt="2-NINE Sports Arena"
                  className="h-full w-full rounded-full object-cover shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
                  loading="eager"
                />
              </div> */}
            {/* </div> */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 mb-6 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-amber-400 mr-2"></span>
              <span className="text-sm font-semibold tracking-wide uppercase">New Collection 2026</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
              Unleash Your <span className="text-amber-400">Potential</span>
            </h1>
            <p className="text-lg md:text-xl text-emerald-100/90 mb-10 leading-relaxed max-w-2xl">
              Equip yourself with professional-grade gear. From the cricket pitch to the gym floor, we have everything you need to dominate your game.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-lg text-emerald-900 bg-amber-400 hover:bg-amber-300 transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-amber-400/20"
              >
                Shop Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-emerald-700 text-base font-bold rounded-lg text-white hover:bg-emerald-800 transition-all duration-300"
              >
                Join Club
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Strip */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-700">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-500">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-emerald-900 mb-4">Shop by Category</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Find the perfect equipment tailored to your sport and training needs.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link 
              key={index}
              to={`/products/category/${encodeURIComponent(category.name.toLowerCase())}`}
              aria-label={`Explore ${category.name} products`}
              className="group relative bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                {category.icon}
              </div>
              <div className="p-8">
                <div className="h-14 w-14 rounded-lg bg-emerald-900 text-amber-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-gray-500 mb-4">{category.desc}</p>
                <span className="inline-flex items-center text-emerald-700 font-semibold group-hover:text-emerald-900">
                  Explore <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-emerald-900 mb-2">Trending Gear</h2>
              <p className="text-gray-600">Top-rated equipment chosen by athletes.</p>
            </div>
            <Link 
              to="/products" 
              className="mt-4 md:mt-0 inline-flex items-center font-bold text-emerald-700 hover:text-emerald-900 transition-colors"
            >
              View All Products <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>

          {status === 'loading' ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-900"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Newsletter/CTA */}
      <div className="bg-emerald-900 py-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Join the 2-nine Community</h2>
            <p className="text-emerald-100 text-lg mt-3">Get updates on new arrivals, exclusive offers, and training tips.</p>
          </div>
          <form className="max-w-2xl mx-auto" onSubmit={handleSubscribe}>
            <div className="flex flex-col sm:flex-row items-stretch gap-4 bg-emerald-800/60 border border-amber-400/20 rounded-2xl p-3 backdrop-blur-sm shadow-xl">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-emerald-200">
                  <Mail className="h-5 w-5" />
                </div>
                <input 
                  type="email" 
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="pl-11 w-full px-6 py-4 rounded-xl bg-white/10 text-white placeholder-emerald-200 border border-transparent focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white/20 transition-all"
                />
              </div>
              <button 
                type="submit"
                className="px-8 py-4 bg-amber-400 text-emerald-900 font-bold rounded-xl hover:bg-amber-300 transition-colors shadow-lg shadow-amber-400/20"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Home;
