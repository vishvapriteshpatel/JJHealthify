import { useState, useMemo, useEffect } from 'react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from './ProductCard';
import useCartStore from '../store/useCartStore';

interface ProductGridProps {
  initialCategory?: string;
  showSections?: boolean;
}

export default function ProductGrid({ initialCategory = 'all', showSections = true }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  useEffect(() => { setSelectedCategory(initialCategory); }, [initialCategory]);

  const searchQuery = useCartStore((s) => s.searchQuery);

  const bestsellers = useMemo(() => PRODUCTS.filter((p) => p.isBestseller), []);
  const favourites  = useMemo(() => PRODUCTS.filter((p) => p.isFavourite),  []);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchQ   = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

      {/* ── BESTSELLERS (swipeable on mobile) ─────────────── */}
      {showSections && (
        <section className="mb-16">
          <SectionHeader eyebrow="Highly recommended" title="Meet our bestsellers" color="leaf" />
          <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-3 sm:overflow-visible sm:pb-0">
            {bestsellers.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                className="w-[72vw] max-w-[260px] flex-shrink-0 snap-center sm:w-auto sm:max-w-none sm:flex-shrink"
              />
            ))}
          </div>
        </section>
      )}

      {/* ── CUSTOMER FAVOURITES ───────────────────────────── */}
      {showSections && (
        <section className="mb-16">
          <SectionHeader eyebrow="Loved by all" title="Customer favourites" color="saffron" />
          <div className="flex overflow-x-auto gap-4 pb-4 snap-x snap-mandatory no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-3 sm:overflow-visible sm:pb-0">
            {favourites.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                className="w-[72vw] max-w-[260px] flex-shrink-0 snap-center sm:w-auto sm:max-w-none sm:flex-shrink"
              />
            ))}
          </div>
        </section>
      )}

      {/* ── FULL COLLECTION ───────────────────────────────── */}
      <section className="scroll-mt-20" id="shop-catalog">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <SectionHeader
            eyebrow="Browse all"
            title={selectedCategory === 'all'
              ? 'Our full collection'
              : `${CATEGORIES.find((c) => c.id === selectedCategory)?.name} Collection`}
            color="leaf"
            inline
          />
          {searchQuery && (
            <p className="text-xs text-stone-600 italic">
              Showing results for "{searchQuery}"
            </p>
          )}
        </div>

        {/* Category tabs */}
        <div className="mb-6 flex overflow-x-auto no-scrollbar gap-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex-shrink-0 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider border transition-all duration-200 ${
                selectedCategory === cat.id
                  ? 'bg-leaf-600 border-leaf-600 text-white'
                  : 'border-stone-200 text-stone-600 hover:border-leaf-400 hover:text-leaf-600 bg-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 border border-dashed border-stone-200 bg-white text-center p-6">
            <span className="text-4xl mb-3">🔍</span>
            <p className="text-sm font-semibold text-ink">No products found</p>
            <p className="mt-1 text-xs text-stone-600">Try a different search or category.</p>
            <button
              onClick={() => { setSelectedCategory('all'); useCartStore.getState().setSearchQuery(''); }}
              className="mt-5 bg-leaf-600 text-white px-6 py-2 text-xs font-bold hover:bg-leaf-700 transition-colors"
            >
              Show all products
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

/* ── Helper: Section header ───────────────────────────────── */
function SectionHeader({
  eyebrow, title, color, inline = false
}: { eyebrow: string; title: string; color: 'leaf' | 'saffron'; inline?: boolean }) {
  const eyebrowColor = color === 'saffron' ? 'text-saffron-500' : 'text-leaf-600';
  return (
    <div className={inline ? '' : 'mb-6'}>
      <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${eyebrowColor} mb-1`}>{eyebrow}</p>
      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">{title}</h2>
    </div>
  );
}
