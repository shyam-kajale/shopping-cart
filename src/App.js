import React from "react";
import ProductList from "./components/ProductList";
import Basket from "./components/Basket";

function App() {
  return (
    <div className="grid grid-cols-2 gap-4 p-6 bg-gray-100 min-h-screen">
      <ProductList />
      <Basket />
    </div>
  );
}

export default App;
