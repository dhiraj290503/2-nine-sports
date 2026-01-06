import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromWishlist } from '../features/wishlist/wishlistSlice';
import { addToCart } from '../features/cart/cartSlice';
import { Trash2, ShoppingCart } from 'lucide-react';

const Wishlist = () => {
  const { items } = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Wishlist is Empty</h2>
        <p className="text-gray-500 mb-8">Save products to quickly find them later.</p>
        <Link
          to="/products"
          className="inline-block bg-emerald-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-800 transition-colors"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-emerald-900 mb-8">My Wishlist</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((product) => (
          <div key={product.id} className="bg-white rounded-xl shadow-md border border-amber-400/20 overflow-hidden">
            <Link to={`/products/${product.id}`} className="block">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
            </Link>
            <div className="p-5">
              <h3 className="text-lg font-bold text-gray-900">{product.name}</h3>
              <p className="mt-1 text-emerald-900 font-extrabold">
                <span className="text-amber-500">₹</span>{product.price.toLocaleString('en-IN')}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <button
                  onClick={() => dispatch(addToCart(product))}
                  className="flex items-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-white px-4 py-2 rounded-full transition-all shadow-md"
                >
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
                <button
                  onClick={() => dispatch(removeFromWishlist(product.id))}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-full transition-all shadow-md"
                  title="Remove"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
