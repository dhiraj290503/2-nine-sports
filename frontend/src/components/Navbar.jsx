import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Menu, X, ChevronDown } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';

const Navbar = () => {
  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showCategories, setShowCategories] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const categories = ['Cricket', 'Football', 'Badminton'];

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 bg-emerald-950/95 backdrop-blur-sm text-white shadow-xl border-b border-emerald-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3">
            <div className="relative h-10 w-10 md:h-12 md:w-12 rounded-full p-[2px] bg-linear-to-br from-amber-300/40 to-emerald-900/10 shadow-lg">
              <img
                src="/brand.png"
                alt="2-NINE Sports Arena"
                className="h-full w-full rounded-full object-cover shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
                loading="eager"
              />
            </div>
            <span className="hidden sm:block text-xl font-bold text-amber-400">2-NINE</span>
          </Link>

          <div className="flex items-center space-x-4">
            {/* Desktop links */}
            <div className="hidden sm:flex items-center space-x-6">
              <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
              <Link to="/products" className="hover:text-amber-400 transition-colors">Products</Link>
              <Link to="/wishlist" className="hover:text-amber-400 transition-colors">Wishlist</Link>
              <Link to="/orders" className="hover:text-amber-400 transition-colors">My Orders</Link>
              <div className="relative">
                <button
                  onClick={() => setShowCategories((s) => !s)}
                  className="hover:text-amber-400 transition-colors"
                  aria-haspopup="true"
                  aria-expanded={showCategories}
                >
                  Categories
                </button>
                {showCategories && (
                  <div className="absolute mt-2 w-48 bg-emerald-950/95 backdrop-blur-sm border border-emerald-800/40 rounded-lg shadow-xl p-2">
                    {categories.map((c) => (
                      <Link
                        key={c}
                        to={`/products/category/${encodeURIComponent(c.toLowerCase())}`}
                        className="block px-3 py-2 text-sm text-white hover:text-amber-400 hover:bg-emerald-900/40 rounded"
                        onClick={() => setShowCategories(false)}
                      >
                        {c}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Cart icon - always visible */}
            <Link to="/cart" className="relative hover:text-amber-400 transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              className="sm:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg hover:bg-emerald-900/40 transition-colors"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* Desktop auth */}
            <div className="hidden sm:flex items-center">
              {user ? (
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-emerald-100">Hi, {user.name}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 hover:text-amber-400 transition-colors"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <Link to="/login" className="flex items-center space-x-1 hover:text-amber-400 transition-colors">
                  <User className="h-5 w-5" />
                  <span>Login</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="h-px bg-linear-to-r from-amber-500/40 via-emerald-700/30 to-transparent"></div>
      {/* Mobile slide-in menu */}
      <div
        className={`fixed inset-0 z-40 sm:hidden transition-opacity ${mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMobileOpen(false)}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div
          className={`absolute right-0 top-0 h-full w-72 bg-emerald-950/95 backdrop-blur-sm border-l border-emerald-800/40 shadow-2xl p-4 transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-amber-400 font-bold text-lg">Menu</span>
            <button
              className="inline-flex items-center justify-center h-9 w-9 rounded-lg hover:bg-emerald-900/40 transition-colors"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="space-y-1">
            <Link to="/" className="block px-3 py-2 rounded hover:bg-emerald-900/40" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link to="/products" className="block px-3 py-2 rounded hover:bg-emerald-900/40" onClick={() => setMobileOpen(false)}>Products</Link>
            <Link to="/wishlist" className="block px-3 py-2 rounded hover:bg-emerald-900/40" onClick={() => setMobileOpen(false)}>Wishlist</Link>
            <Link to="/orders" className="block px-3 py-2 rounded hover:bg-emerald-900/40" onClick={() => setMobileOpen(false)}>My Orders</Link>
            <div className="mt-2">
              <button
                className="w-full flex items-center justify-between px-3 py-2 rounded hover:bg-emerald-900/40"
                onClick={() => setMobileCategoriesOpen((o) => !o)}
                aria-expanded={mobileCategoriesOpen}
                aria-controls="mobile-categories"
              >
                <span>Categories</span>
                <ChevronDown className={`h-5 w-5 transition-transform ${mobileCategoriesOpen ? 'rotate-180' : ''}`} />
              </button>
              <div
                id="mobile-categories"
                className={`overflow-hidden transition-[max-height,opacity] duration-300 ${mobileCategoriesOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="pl-1 pt-1 space-y-1">
                  {categories.map((c) => (
                    <Link
                      key={c}
                      to={`/products/category/${encodeURIComponent(c.toLowerCase())}`}
                      className="block px-3 py-2 rounded hover:bg-emerald-900/40"
                      onClick={() => { setMobileCategoriesOpen(false); setMobileOpen(false); }}
                    >
                      {c}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-4">
              {user ? (
                <button
                  onClick={() => { setMobileOpen(false); handleLogout(); }}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-white px-3 py-2 rounded transition-colors"
                >
                  <LogOut className="h-5 w-5" /> Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  className="block px-3 py-2 rounded bg-emerald-900 text-white text-center hover:bg-emerald-800 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  <span className="inline-flex items-center gap-2 justify-center"><User className="h-5 w-5" /> Login</span>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
