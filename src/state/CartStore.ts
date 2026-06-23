import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

/**
 * Cart Store
 * Local state collocation using Zustand
 * Ensures adding to cart doesn't trigger global re-renders
 */

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
}

interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;

  // Actions
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getItemById: (id: string) => CartItem | undefined;
}

export const useCartStore = create<CartState>()(
  devtools(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,

      addItem: (item) => {
        set((state) => {
          const existingItem = state.items.find((i) => i.id === item.id);

          if (existingItem) {
            // Update quantity if item already exists
            existingItem.quantity += 1;
            return {
              items: [...state.items],
              totalItems: state.totalItems + 1,
              totalPrice: state.totalPrice + item.price,
            };
          } else {
            // Add new item
            return {
              items: [...state.items, { ...item, quantity: 1 }],
              totalItems: state.totalItems + 1,
              totalPrice: state.totalPrice + item.price,
            };
          }
        });
      },

      removeItem: (id) => {
        set((state) => {
          const item = state.items.find((i) => i.id === id);
          if (!item) return state;

          return {
            items: state.items.filter((i) => i.id !== id),
            totalItems: state.totalItems - item.quantity,
            totalPrice: state.totalPrice - item.price * item.quantity,
          };
        });
      },

      updateQuantity: (id, quantity) => {
        set((state) => {
          const item = state.items.find((i) => i.id === id);
          if (!item) return state;

          const oldTotalPrice = item.price * item.quantity;
          const newTotalPrice = item.price * quantity;
          const priceDifference = newTotalPrice - oldTotalPrice;

          if (quantity <= 0) {
            return {
              items: state.items.filter((i) => i.id !== id),
              totalItems: state.totalItems - item.quantity,
              totalPrice: state.totalPrice - oldTotalPrice,
            };
          }

          item.quantity = quantity;
          return {
            items: [...state.items],
            totalItems: state.totalItems + (quantity - item.quantity),
            totalPrice: state.totalPrice + priceDifference,
          };
        });
      },

      clearCart: () => {
        set({
          items: [],
          totalItems: 0,
          totalPrice: 0,
        });
      },

      getItemById: (id) => {
        return get().items.find((item) => item.id === id);
      },
    }),
    {
      name: 'cart-store',
    }
  )
);
