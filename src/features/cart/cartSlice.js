import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {},
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action) => {
      const product = action.payload;
      if (state.items[product.id]) {
        state.items[product.id].quantity += 1;
      } else {
        state.items[product.id] = { ...product, quantity: 1 };
      }
    },
    removeItem: (state, action) => {
      const id = action.payload;
      if (state.items[id].quantity > 1) {
        state.items[id].quantity -= 1;
      } else {
        delete state.items[id];
      }
    },
  },
});

export const { addItem, removeItem } = cartSlice.actions;

// Selectors
export const selectCartItems = (state) => Object.values(state.cart.items);

export const selectTotals = (state) => {
  const items = Object.values(state.cart.items);

  let subTotal = 0;
  let savings = 0;

  // Prepare savings per item
  const itemSavings = {};

  const cheese = items.find(i => i.name === "Cheese");
  const soup = items.find(i => i.name === "Soup");
  const bread = items.find(i => i.name === "Bread");
  const butter = items.find(i => i.name === "Butter");

  items.forEach((item) => {
    subTotal += item.price * item.quantity;
    itemSavings[item.id] = 0; // initialize
  });

  // Offer 1: Buy 1 Cheese, get 1 free
  if (cheese) {
    const save = Math.floor(cheese.quantity / 2) * cheese.price;
    savings += save;
    itemSavings[cheese.id] += save;
  }

  // Offer 2: Buy 1 Soup, get 1 Bread half price
  if (soup && bread) {
    const save = Math.min(soup.quantity, bread.quantity) * (bread.price / 2);
    savings += save;
    itemSavings[bread.id] += save;
  }

  // Offer 3: Get a third off Butter
  if (butter) {
    const save = (butter.price / 3) * butter.quantity;
    savings += save;
    itemSavings[butter.id] += save;
  }

  return {
    subTotal: subTotal.toFixed(2),
    savings: savings.toFixed(2),
    total: (subTotal - savings).toFixed(2),
    itemSavings, // important for per-item display
  };
};

export default cartSlice.reducer;
