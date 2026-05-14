import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartLine } from "../../types";

const STORAGE_KEY = "northline_cart_v1";

function readStorage(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw) as unknown;
    if (!Array.isArray(data)) return [];
    return data.filter(
      (row): row is CartLine =>
        row &&
        typeof row === "object" &&
        typeof (row as CartLine).productId === "number" &&
        typeof (row as CartLine).qty === "number" &&
        typeof (row as CartLine).price === "number"
    );
  } catch {
    return [];
  }
}

type CartState = {
  items: CartLine[];
};

const initialState: CartState = {
  items: readStorage(),
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addOne(state, action: PayloadAction<Omit<CartLine, "qty">>) {
      const { productId, title, price, image } = action.payload;
      const found = state.items.find((i) => i.productId === productId);
      if (found) {
        found.qty += 1;
      } else {
        state.items.push({ productId, title, price, image, qty: 1 });
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
      } catch {
        /* ignore quota */
      }
    },
    removeLine(state, action: PayloadAction<number>) {
      state.items = state.items.filter((i) => i.productId !== action.payload);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
      } catch {
        /* ignore */
      }
    },
    setQty(state, action: PayloadAction<{ productId: number; qty: number }>) {
      const line = state.items.find((i) => i.productId === action.payload.productId);
      if (!line) return;
      const q = Math.max(1, Math.min(99, Math.floor(action.payload.qty)));
      line.qty = q;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
      } catch {
        /* ignore */
      }
    },
    clearCart(state) {
      state.items = [];
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* ignore */
      }
    },
  },
});

export const { addOne, removeLine, setQty, clearCart } = cartSlice.actions;
