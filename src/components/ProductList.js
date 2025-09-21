import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { products } from "../data/products";
import { addItem } from "../features/cart/cartSlice";

const ProductList = () => {
  const dispatch = useDispatch();

  const cartItemsObj = useSelector((state) => state.cart.items || {});
  const isInCart = (id) => Boolean(cartItemsObj[id]);

  return (
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-lg font-bold mb-2">Products</h2>
      {products.map((p) => (
        <div key={p.id} className="flex justify-between items-center mb-2 text-base">
          <span>{p.name}</span>
          <span>£ {p.price.toFixed(2)}</span>
           <button
            className={`px-3 py-1 rounded ${
              isInCart(p.id)
                ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600"
            }`}
            disabled={isInCart(p.id)}
            onClick={() => dispatch(addItem(p))}
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
