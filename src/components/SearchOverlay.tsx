import { useEffect, useState, useRef, useMemo } from 'react';
import useCartStore from '../store/useCartStore';
import { PRODUCTS } from '../data/products';
import { Search, X, ArrowLeft, ChevronRight } from 'lucide-react';

export default function SearchOverlay() {
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isSearchOpen  = useCartStore((s) => s.isSearchOpen);
  const setSearchOpen = useCartStore((s) => s.setSearchOpen);
  const searchQuery   = useCartStore((s) => s.searchQuery);
  const setSearchQuery = useCartStore((s) => s.setSearchQuery);

  const SUGGESTIONS = ['Diet Mamra', 'Bajra Flakes', 'Methi Khakra', 'Multigrain Mix'];

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (isSearchOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isSearchOpen]);

  const fuzzyMatch = (query: string, text: string): boolean => {
    const q = query.toLowerCase();
    const t = text.toLowerCase();
    let qIndex = 0;
    for (let i = 0; i < t.length && qIndex < q.length; i++) {
      if (t[i] === q[qIndex]) qIndex++;
    }
    return qIndex === q.length;
  };

  const matches = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) => fuzzyMatch(q, p.name) || fuzzyMatch(q, p.description)
    );
  }, [searchQuery]);

  if (!mounted || !isSearchOpen) return null;

  const close = () => {
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleProductClick = (product: typeof PRODUCTS[0]) => {
    setSearchOpen(false);
    // Navigate to the dedicated product page
    window.location.href = `/product/${product.id}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-chalk animate-in fade-in duration-200">
      {/* Header bar */}
      <div className="flex h-16 items-center gap-3 border-b border-stone-200 bg-white px-4 shadow-sm">
        <button onClick={close} className="p-1.5 text-ink hover:text-leaf-600 transition-colors" aria-label="Back">
          <ArrowLeft className="h-5 w-5" />
        </button>

        <div className="relative flex-grow">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 stroke-[1.5]" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search mamra, khakra, millets…"
            className="w-full bg-parchment border border-stone-200 py-2 pl-10 pr-10 text-sm font-sans focus:border-leaf-400 focus:bg-white focus:outline-none transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-ink transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <button
          onClick={close}
          className="text-xs font-bold uppercase tracking-wider text-stone-600 hover:text-leaf-600 transition-colors whitespace-nowrap"
        >
          Cancel
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 py-6 sm:px-6">
        {!searchQuery.trim() ? (
          /* Suggestions */
          <div className="animate-in fade-in duration-200">
            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-4">
              Suggestions
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => { setSearchQuery(s); inputRef.current?.focus(); }}
                  className="border border-stone-200 bg-white px-4 py-2 text-xs font-semibold text-ink hover:border-leaf-400 hover:text-leaf-600 transition-all"
                >
                  {s}
                </button>
              ))}
            </div>

            {/* Category quick-links */}
            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-4 mt-8">
              Browse by Category
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: 'mamra',   label: 'Mamra',   emoji: '🍚' },
                { id: 'millets', label: 'Millets',  emoji: '🌾' },
                { id: 'khakra',  label: 'Khakra',   emoji: '🫓' },
                { id: 'snacks',  label: 'Snacks',   emoji: '🥜' },
              ].map((cat) => (
                <a
                  key={cat.id}
                  href={`/category/${cat.id}`}
                  onClick={close}
                  className="flex items-center gap-3 border border-stone-200 bg-white p-4 hover:border-leaf-400 hover:bg-leaf-50 transition-all group"
                >
                  <span className="text-2xl">{cat.emoji}</span>
                  <span className="text-sm font-semibold text-ink group-hover:text-leaf-700 transition-colors">
                    {cat.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        ) : (
          /* Product results */
          <div className="animate-in fade-in duration-200">
            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-4">
              Products ({matches.length})
            </p>
            {matches.length > 0 ? (
              <div className="space-y-2">
                {matches.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleProductClick(product)}
                    className="w-full flex items-center gap-4 bg-white border border-stone-200 p-3 hover:border-leaf-400 hover:bg-leaf-50 transition-all group text-left"
                  >
                    <div className="h-14 w-14 flex-shrink-0 bg-parchment p-1.5 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="text-sm font-semibold text-ink group-hover:text-leaf-700 transition-colors truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-stone-500 mt-0.5">
                        From ₹{product.options[0].price}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-stone-400 group-hover:text-leaf-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-stone-200 bg-white py-12 text-center">
                <span className="text-4xl">🌿</span>
                <p className="mt-3 text-sm font-semibold text-ink">No results for "{searchQuery}"</p>
                <p className="mt-1 text-xs text-stone-500">Try different keywords.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
