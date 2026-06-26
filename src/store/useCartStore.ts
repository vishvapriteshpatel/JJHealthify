import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../data/products';

export interface CartItem {
  product: Product;
  selectedWeight: string;
  selectedPrice: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  setCartOpen: (isOpen: boolean) => void;
  isMenuOpen: boolean;
  setMenuOpen: (isOpen: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (isOpen: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  addItem: (product: Product, weight: string, price: number, quantity?: number) => void;
  removeItem: (productId: string, weight: string) => void;
  updateQuantity: (productId: string, weight: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
      isMenuOpen: false,
      setMenuOpen: (isOpen) => set({ isMenuOpen: isOpen }),
      isSearchOpen: false,
      setSearchOpen: (isOpen) => set({ isSearchOpen: isOpen }),
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      addItem: (product, weight, price, quantity = 1) => {
        const currentItems = get().items;
        const existingItemIndex = currentItems.findIndex(
          (item) => item.product.id === product.id && item.selectedWeight === weight
        );

        if (existingItemIndex > -1) {
          const updatedItems = [...currentItems];
          updatedItems[existingItemIndex].quantity += quantity;
          set({ items: updatedItems });
        } else {
          set({
            items: [...currentItems, { product, selectedWeight: weight, selectedPrice: price, quantity }],
          });
        }
      },
      removeItem: (productId, weight) => {
        set({
          items: get().items.filter(
            (item) => !(item.product.id === productId && item.selectedWeight === weight)
          ),
        });
      },
      updateQuantity: (productId, weight, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, weight);
          return;
        }
        const updatedItems = get().items.map((item) =>
          item.product.id === productId && item.selectedWeight === weight
            ? { ...item, quantity }
            : item
        );
        set({ items: updatedItems });
      },
      clearCart: () => set({ items: [] }),
      getTotalPrice: () => {
        return get().items.reduce((sum, item) => sum + item.selectedPrice * item.quantity, 0);
      },
      getTotalItems: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'jj-healthify-cart',
      partialize: (state) => ({ items: state.items }) as any,
    }
  )
);
export default useCartStore;
