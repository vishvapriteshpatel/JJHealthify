import { useState } from 'react';
import type { Product, ProductOption } from '../data/products';
import useCartStore from '../store/useCartStore';
import { ShoppingBag, ArrowRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className = '' }: ProductCardProps) {
  const [selectedOption, setSelectedOption] = useState<ProductOption>(product.options[0]);
  const [isAdding, setIsAdding] = useState(false);
  const addItem     = useCartStore((s) => s.addItem);
  const setCartOpen = useCartStore((s) => s.setCartOpen);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();          // don't navigate when clicking the button
    e.stopPropagation();
    setIsAdding(true);
    addItem(product, selectedOption.weight, selectedOption.price, 1);
    setTimeout(() => {
      setIsAdding(false);
      setCartOpen(true);
    }, 400);
  };

  const handleWeightClick = (e: React.MouseEvent, option: ProductOption) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedOption(option);
  };

  return (
    // Clicking the card navigates to the product detail page
    <a
      id={product.id}
      href={`/product/${product.id}`}
      className={`group flex flex-col bg-white overflow-hidden border border-stone-200 hover:border-leaf-300 hover:shadow-lg transition-all duration-300 ${className}`}
    >
      {/* Image area */}
      <div className="relative bg-parchment p-4 sm:p-6 aspect-square flex items-center justify-center overflow-hidden">
        {/* Badges */}
        <div className="absolute top-2 left-2 z-10 flex flex-col gap-1">
          {product.isBestseller && (
            <span className="bg-leaf-600 text-white text-[8px] sm:text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
              Bestseller
            </span>
          )}
          {product.isFavourite && (
            <span className="bg-saffron-500 text-white text-[8px] sm:text-[9px] font-bold uppercase tracking-wider px-2 py-0.5">
              ♥ Favourite
            </span>
          )}
        </div>

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-108"
          style={{ filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.08))' }}
        />

        {/* Hover overlay arrow */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-leaf-600 text-white p-2.5 shadow-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Info area */}
      <div className="flex flex-col flex-grow p-3 sm:p-4">
        <h3 className="font-display text-sm sm:text-base font-semibold text-ink leading-snug line-clamp-2 group-hover:text-leaf-700 transition-colors">
          {product.name}
        </h3>

        {/* Weight pills */}
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {product.options.map((opt) => (
            <button
              key={opt.weight}
              onClick={(e) => handleWeightClick(e, opt)}
              className={`px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold border transition-all duration-200 ${
                selectedOption.weight === opt.weight
                  ? 'bg-leaf-600 border-leaf-600 text-white'
                  : 'bg-white border-stone-200 text-ink-soft hover:border-leaf-400'
              }`}
            >
              {opt.weight.replace(' (Pack of ', ' ×').replace(')', '')}
            </button>
          ))}
        </div>

        {/* Price + Add to cart */}
        <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between">
          <span className="font-display text-lg font-bold text-ink">
            ₹{selectedOption.price}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-all duration-300 ${
              isAdding
                ? 'bg-leaf-100 text-leaf-700'
                : 'bg-leaf-600 text-white hover:bg-leaf-700 hover:scale-105 active:scale-95'
            }`}
          >
            <ShoppingBag className="h-3 w-3" />
            {isAdding ? '✓' : 'Add'}
          </button>
        </div>
      </div>
    </a>
  );
}
