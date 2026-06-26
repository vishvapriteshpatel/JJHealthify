import { useState } from 'react';
import type { Product, ProductOption } from '../data/products';
import useCartStore from '../store/useCartStore';
import { ShoppingBag, ArrowLeft, Check, Star } from 'lucide-react';

interface Props {
  product: Product;
}

export default function ProductDetailClient({ product }: Props) {
  const [selected, setSelected]  = useState<ProductOption>(product.options[0]);
  const [quantity, setQuantity]  = useState(1);
  const [added, setAdded]        = useState(false);

  const addItem     = useCartStore((s) => s.addItem);
  const setCartOpen = useCartStore((s) => s.setCartOpen);

  const handleAddToCart = () => {
    addItem(product, selected.weight, selected.price, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setCartOpen(true);
    }, 800);
  };

  // Category colour
  const catColors: Record<string, string> = {
    mamra:   'bg-saffron-100 text-saffron-600',
    millets: 'bg-leaf-100 text-leaf-700',
    khakra:  'bg-earth-100 text-earth-600',
    snacks:  'bg-stone-100 text-stone-600',
  };

  const highlights = [
    '100% Natural Ingredients',
    'No Preservatives or Additives',
    'Freshly Packed to Order',
    'Direct WhatsApp Confirmation',
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">

        {/* ── Left: Image ─────────────────────────────────── */}
        <div className="flex flex-col gap-4">
          <div className="relative bg-parchment aspect-square flex items-center justify-center overflow-hidden p-10 sm:p-16">
            {/* Soft green blob */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="h-2/3 w-2/3 rounded-full bg-leaf-100/60 blur-3xl"></div>
            </div>

            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
              {product.isBestseller && (
                <span className="bg-leaf-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1">
                  Bestseller
                </span>
              )}
              {product.isFavourite && (
                <span className="bg-saffron-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1">
                  ♥ Favourite
                </span>
              )}
            </div>

            <img
              src={product.image}
              alt={product.name}
              className="relative z-10 h-full w-full object-contain"
              style={{ filter: 'drop-shadow(0 16px 32px rgba(0,0,0,0.1))' }}
            />
          </div>
        </div>

        {/* ── Right: Info ──────────────────────────────────── */}
        <div className="flex flex-col">
          {/* Back link */}
          <a
            href={`/category/${product.category}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-leaf-600 transition-colors mb-5 self-start group"
          >
            <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
            Back to {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
          </a>

          {/* Category tag */}
          <span className={`inline-flex self-start px-3 py-1 text-[11px] font-bold uppercase tracking-wider mb-3 ${catColors[product.category] ?? 'bg-stone-100 text-stone-600'}`}>
            {product.category}
          </span>

          {/* Title */}
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink leading-tight">
            {product.name}
          </h1>

          {/* Star rating (decorative) */}
          <div className="flex items-center gap-1.5 mt-3">
            {[1,2,3,4,5].map((i) => (
              <Star key={i} className={`h-4 w-4 ${i <= 4 ? 'text-saffron-400 fill-saffron-400' : 'text-stone-300 fill-stone-300'}`} />
            ))}
            <span className="text-xs text-stone-500 ml-1 font-medium">4.0 · 38 reviews</span>
          </div>

          {/* Description */}
          <p className="mt-5 text-sm sm:text-base text-stone-600 leading-relaxed font-light">
            {product.description}
          </p>

          {/* Highlights */}
          <ul className="mt-5 space-y-2">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2.5 text-sm text-ink-soft">
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center bg-leaf-100">
                  <Check className="h-3 w-3 text-leaf-600 stroke-[2.5]" />
                </span>
                {h}
              </li>
            ))}
          </ul>

          {/* Divider */}
          <div className="my-6 border-t border-stone-200" />

          {/* Weight selector */}
          <div className="mb-5">
            <p className="text-[11px] font-bold uppercase tracking-widest text-stone-500 mb-2.5">
              Select Weight
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.options.map((opt) => (
                <button
                  key={opt.weight}
                  onClick={() => setSelected(opt)}
                  className={`border-2 px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    selected.weight === opt.weight
                      ? 'border-leaf-600 bg-leaf-50 text-leaf-700'
                      : 'border-stone-200 bg-white text-ink-soft hover:border-leaf-300'
                  }`}
                >
                  <span className="block text-base font-bold">{opt.weight.replace(' (Pack of ', ' ×').replace(')', '')}</span>
                  <span className="block text-xs mt-0.5 font-medium">₹{opt.price}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-4xl font-bold text-ink">₹{selected.price}</span>
            <span className="text-sm text-stone-500 font-medium">per {selected.weight.replace(' (Pack of ', ' ×').replace(')', '')}</span>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-3">
            {/* Quantity stepper */}
            <div className="flex items-center border-2 border-stone-200 overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-3 text-ink hover:bg-stone-100 transition-colors font-bold text-lg leading-none"
              >
                −
              </button>
              <span className="px-4 text-sm font-bold text-ink min-w-[2.5rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-3 text-ink hover:bg-stone-100 transition-colors font-bold text-lg leading-none"
              >
                +
              </button>
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              className={`flex-grow flex items-center justify-center gap-2.5 py-3.5 text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                added
                  ? 'bg-leaf-100 text-leaf-700'
                  : 'bg-leaf-600 text-white hover:bg-leaf-700 hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {added ? (
                <><Check className="h-4 w-4" /> Added to Cart!</>
              ) : (
                <><ShoppingBag className="h-4 w-4" /> Add to Cart – ₹{selected.price * quantity}</>
              )}
            </button>
          </div>

          {/* WhatsApp note */}
          <p className="mt-4 flex items-center gap-2 text-xs text-stone-500 font-light">
            <span className="text-base">💬</span>
            You'll confirm this order directly via WhatsApp.
          </p>
        </div>
      </div>
    </div>
  );
}
