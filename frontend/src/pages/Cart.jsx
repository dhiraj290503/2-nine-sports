import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCart, updateQuantity, clearCart } from '../features/cart/cartSlice';
import { Trash2 } from 'lucide-react';
import Swal from 'sweetalert2';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items } = useSelector((state) => state.cart);
  const [processing, setProcessing] = useState(false);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link
          to="/products"
          className="inline-block bg-emerald-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-800 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
        <div className="lg:col-span-7">
          <ul className="border-t border-b border-gray-200 divide-y divide-gray-200">
            {items.map((item) => (
              <li key={item.id} className="flex py-6 sm:py-10">
                <div className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 rounded-md object-center object-cover sm:w-48 sm:h-48"
                  />
                </div>

                <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                  <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                    <div>
                      <div className="flex justify-between">
                        <h3 className="text-sm">
                          <Link to={`/products/${item.id}`} className="font-medium text-gray-700 hover:text-gray-800">
                            {item.name}
                          </Link>
                        </h3>
                      </div>
                      <p className="mt-1 text-sm font-medium text-gray-900">₹{item.price.toLocaleString('en-IN')}</p>
                    </div>

                    <div className="mt-4 sm:mt-0 sm:pr-9">
                      <label htmlFor={`quantity-${item.id}`} className="sr-only">
                        Quantity, {item.name}
                      </label>
                      <select
                        id={`quantity-${item.id}`}
                        name={`quantity-${item.id}`}
                        value={item.quantity}
                        onChange={(e) => dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))}
                        className="max-w-full rounded-md border border-gray-300 py-1.5 text-base leading-5 font-medium text-gray-700 text-left shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        ))}
                      </select>

                      <div className="absolute top-0 right-0">
                        <button
                          type="button"
                          onClick={() => dispatch(removeFromCart(item.id))}
                          className="-m-2 p-2 inline-flex text-gray-400 hover:text-gray-500"
                        >
                          <span className="sr-only">Remove</span>
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Order summary */}
        <div className="lg:col-span-5 mt-16 rounded-lg bg-gray-50 px-4 py-6 sm:p-6 lg:p-8 lg:mt-0 lg:is-sticky lg:top-20">
          <h2 className="text-lg font-medium text-gray-900">Order summary</h2>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">Subtotal</p>
              <p className="text-sm font-medium text-gray-900">₹{subtotal.toLocaleString('en-IN')}</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">Tax</p>
              <p className="text-sm font-medium text-gray-900">₹{tax.toLocaleString('en-IN')}</p>
            </div>
            <div className="flex items-center justify-between border-t border-gray-200 pt-4">
              <p className="text-base font-medium text-gray-900">Order total</p>
              <p className="text-base font-medium text-gray-900">₹{total.toLocaleString('en-IN')}</p>
            </div>
          </div>

          <div className="mt-8">
            <button
              className="w-full bg-emerald-900 text-white py-3 px-4 rounded-lg font-semibold hover:bg-emerald-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={processing || items.length === 0}
              onClick={async () => {
                if (processing || items.length === 0) return;
                setProcessing(true);
                try {
                  await Swal.fire({
                    title: 'Purchase Successful',
                    text: `Your order for ${items.length} item(s) has been placed.`,
                    icon: 'success',
                    iconColor: '#f59e0b',
                    background: '#0b1f1a',
                    color: '#ffffff',
                    confirmButtonColor: '#f59e0b',
                    confirmButtonText: 'Continue Shopping',
                  });
                  const order = {
                    orderId: Date.now().toString(),
                    date: new Date().toISOString(),
                    items: items,
                    subtotal,
                    tax,
                    total
                  };
                  try {
                    const existing = JSON.parse(localStorage.getItem('orders') || '[]');
                    existing.push(order);
                    localStorage.setItem('orders', JSON.stringify(existing));
                  } catch (e) {
                    const _ = e;
                  }
                  dispatch(clearCart());
                  navigate('/products');
                } finally {
                  setProcessing(false);
                }
              }}
            >
              {processing ? 'Processing...' : 'Proceed to Checkout'}
            </button>
            <Link
              to="/products"
              className="block text-center mt-4 text-emerald-900 hover:text-emerald-700 font-medium"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
