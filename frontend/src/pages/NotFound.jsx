import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="text-center max-w-lg">
        <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-emerald-900 text-amber-400 shadow-lg mb-6">
          <span className="text-2xl font-bold">404</span>
        </div>
        <h1 className="text-3xl font-extrabold text-emerald-900">Page Not Found</h1>
        <p className="mt-3 text-gray-600">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="px-6 py-3 bg-amber-400 text-emerald-900 font-bold rounded-lg hover:bg-amber-300 transition-colors"
          >
            Go to Home
          </Link>
          <Link
            to="/products"
            className="px-6 py-3 border-2 border-emerald-800 text-emerald-900 font-bold rounded-lg hover:bg-emerald-900 hover:text-white transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
