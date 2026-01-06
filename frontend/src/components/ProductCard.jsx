import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { addToWishlist, removeFromWishlist } from "../features/wishlist/wishlistSlice";
import { ShoppingCart, Heart } from "lucide-react";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const inWishlist = wishlistItems.some((p) => p.id === product.id);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };
  const toggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-amber-400/20 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-0.5">
      <Link to={`/products/${product.id}`} className="block">
        <div className="relative h-56 w-full overflow-hidden bg-gray-100">
          <img
            src={product.image || 'https://via.placeholder.com/400x300?text=No+Image'}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
              e.target.onerror = null;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-900 text-amber-300 shadow">
            {product.category}
          </span>
          <button
            onClick={toggleWishlist}
            title={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
            className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition-colors ${
              inWishlist ? 'bg-amber-400 text-emerald-900' : 'bg-white text-emerald-900'
            }`}
          >
            <Heart size={18} className={inWishlist ? 'fill-emerald-900' : ''} />
          </button>
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-gray-900 truncate">
          {product.name}
        </h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xl font-extrabold text-emerald-900">
            <span className="text-amber-500">₹</span>{product.price.toLocaleString("en-IN")}
          </span>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-white px-4 py-2 rounded-full transition-all active:scale-95 shadow-md"
          >
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
 
