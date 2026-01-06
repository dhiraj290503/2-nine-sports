import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import axios from 'axios';
import { API_BASE_URL } from '../lib/api';
import { ArrowRight, ShieldCheck, Truck, Medal } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [fetchedProduct, setFetchedProduct] = useState(null);
  const [error, setError] = useState(null);

  // Optimistically try to find in Redux store first
  const productFromStore = useSelector((state) =>
    state.products.items.find((p) => p.id === id)
  );

  useEffect(() => {
    if (productFromStore) return;
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/products/${id}`);
        setFetchedProduct(response.data);
      } catch {
        setError('Failed to fetch product');
      }
    };
    fetchProduct();
  }, [id, productFromStore]);

  const product = productFromStore || fetchedProduct;
  const isLoading = !product && !error;
  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart(product));
    }
  };

  if (isLoading) return <div className="text-center py-20">Loading...</div>;
  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
  if (!product) return <div className="text-center py-20">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:items-start">
        {/* Image focus */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[420px] sm:h-[520px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
          <span className="absolute top-4 left-4 px-3 py-1 text-xs font-semibold rounded-full bg-emerald-900 text-amber-300 shadow">
            {product.category}
          </span>
        </div>

        {/* Buy box */}
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-emerald-900">
              {product.name}
            </h1>
            <p className="mt-2 text-2xl sm:text-3xl font-bold text-emerald-900">
              <span className="text-amber-500">₹</span>{product.price.toLocaleString('en-IN')}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAddToCart}
              className="inline-flex items-center justify-center px-6 py-3 bg-emerald-900 text-white rounded-lg hover:bg-emerald-800 transition-all shadow-md active:scale-95 w-full sm:w-auto"
            >
              Add to Cart <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 bg-emerald-50 rounded-lg p-3">
              <Medal className="h-5 w-5 text-emerald-700" />
              <div>
                <div className="text-sm font-bold text-gray-900">Premium Quality</div>
                <div className="text-xs text-gray-600">Certified authentic gear</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-emerald-50 rounded-lg p-3">
              <Truck className="h-5 w-5 text-emerald-700" />
              <div>
                <div className="text-sm font-bold text-gray-900">Fast Delivery</div>
                <div className="text-xs text-gray-600">Pan-India shipping</div>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-emerald-50 rounded-lg p-3">
              <ShieldCheck className="h-5 w-5 text-emerald-700" />
              <div>
                <div className="text-sm font-bold text-gray-900">Secure Payment</div>
                <div className="text-xs text-gray-600">100% protection</div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="border rounded-xl p-5 bg-white">
            <h3 className="text-lg font-bold text-emerald-900 mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
