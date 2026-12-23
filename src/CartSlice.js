import { createSlice } from "@reduxjs/toolkit";

const matchesItem = (item, payload) => {
  const targetName = typeof payload === "string" ? payload : payload?.name;
  const targetKey = typeof payload === "object" ? payload?.key : undefined;
  return (targetKey && item.key === targetKey) || item.name === targetName;
};

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.find((item) => matchesItem(item, action.payload));
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },
    incrementQuantity: (state, action) => {
      const existingItem = state.find((item) => matchesItem(item, action.payload));
      if (existingItem) {
        existingItem.quantity += 1;
      }
    },
    decrementQuantity: (state, action) => {
      const index = state.findIndex((item) => matchesItem(item, action.payload));
      if (index !== -1) {
        if (state[index].quantity > 1) {
          state[index].quantity -= 1;
        } else {
          state.splice(index, 1);
        }
      }
    },
    removeFromCart: (state, action) => {
      return state.filter((item) => !matchesItem(item, action.payload));
    },
    clearCart: () => [],
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

// Export the slice then imported by store
export default cartSlice.reducer;