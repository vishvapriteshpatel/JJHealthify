import { useEffect, useState } from 'react';
import useCartStore from '../store/useCartStore';
import { X, MessageSquare, MapPin, Phone } from 'lucide-react';

export default function MobileMenu() {
  const [mounted, setMounted] = useState(false);
  const isMenuOpen = useCartStore((s) => s.isMenuOpen);
  const setMenuOpen = useCartStore((s) => s.setMenuOpen);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isMenuOpen]);

  if (!mounted) return null;

  const close = () => setMenuOpen(false);

  const navigate = (id: string) => {
    close();
    const isHome = window.location.pathname === '/' || window.location.pathname === '';
    if (isHome) {
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 300);
    } else {
      window.location.href = `/#${id}`;
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer */}
      <div className={`fixed top-0 bottom-0 left-0 z-50 flex w-80 flex-col bg-chalk border-r border-stone-200 shadow-2xl transition-transform duration-300 ease-out ${
        isMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-stone-200 bg-leaf-600">
          <a href="/" onClick={close} className="flex items-center gap-2">
            <span className="text-xl">🌿</span>
            <span className="font-display text-lg font-bold text-white">JJ Healthify</span>
          </a>
          <button onClick={close} className="p-1.5 text-white hover:text-leaf-200 transition-colors" aria-label="Close menu">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar py-6 px-5">
          <nav className="flex flex-col gap-0.5">
            <a
              href="/"
              onClick={close}
              className="flex items-center gap-3 py-3 text-sm font-semibold text-ink hover:text-leaf-600 transition-colors border-b border-stone-100"
            >
              Home
            </a>
            <p className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mt-4 mb-2">SHOP</p>
            {[
              { id: 'mamra',   label: 'Mamra',   href: '/category/mamra' },
              { id: 'millets', label: 'Millets',  href: '/category/millets' },
              { id: 'khakra',  label: 'Khakra',   href: '/category/khakra' },
              { id: 'snacks',  label: 'Snacks',   href: '/category/snacks' },
            ].map((cat) => (
              <a
                key={cat.id}
                href={cat.href}
                onClick={close}
                className="flex items-center gap-3 py-3 text-sm font-medium text-stone-600 hover:text-leaf-600 transition-colors border-b border-stone-100"
              >
                {cat.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Footer */}
        <div className="border-t border-stone-200 p-4 bg-parchment text-center">
          <p className="text-[10px] text-stone-400">&copy; {new Date().getFullYear()} JJ Healthify</p>
        </div>
      </div>
    </>
  );
}
