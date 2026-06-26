import { useEffect, useState } from 'react';
import useCartStore from '../store/useCartStore';
import { ShoppingBag, Menu, Search } from 'lucide-react';

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const totalItems   = useCartStore((s) => s.getTotalItems());
  const setCartOpen  = useCartStore((s) => s.setCartOpen);
  const setMenuOpen  = useCartStore((s) => s.setMenuOpen);
  const setSearchOpen = useCartStore((s) => s.setSearchOpen);

  useEffect(() => setMounted(true), []);
  const cartCount = mounted ? totalItems : 0;

  return (
    <header className="sticky top-0 z-40 w-full bg-chalk/90 backdrop-blur-md border-b border-stone-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Left: Hamburger */}
        <div className="flex flex-1 items-center">
          <button
            onClick={() => setMenuOpen(true)}
            className="p-2 -ml-2 text-ink hover:text-leaf-600 transition-colors"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6 stroke-[1.5]" />
          </button>
        </div>

        {/* Centre: Brand */}
        <a href="/" className="flex-shrink-0 flex items-center gap-2 group">
          <span className="text-2xl">🌿</span>
          <span className="font-display text-xl font-bold text-ink group-hover:text-leaf-600 transition-colors tracking-tight">
            JJ Healthify
          </span>
        </a>

        {/* Right: Search + Cart */}
        <div className="flex flex-1 items-center justify-end gap-1">
          <button
            onClick={() => setSearchOpen(true)}
            className="p-2 text-ink hover:text-leaf-600 transition-colors"
            aria-label="Search"
          >
            <Search className="h-5 w-5 stroke-[1.5]" />
          </button>
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2 text-ink hover:text-leaf-600 transition-colors"
            aria-label="Cart"
          >
            <ShoppingBag className="h-5 w-5 stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-leaf-500 text-[10px] font-bold text-white ring-2 ring-chalk">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
