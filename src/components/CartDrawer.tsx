import { useEffect, useState } from 'react';
import useCartStore from '../store/useCartStore';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

export default function CartDrawer() {
  const [mounted, setMounted] = useState(false);

  const items          = useCartStore((s) => s.items);
  const isCartOpen     = useCartStore((s) => s.isCartOpen);
  const setCartOpen    = useCartStore((s) => s.setCartOpen);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem     = useCartStore((s) => s.removeItem);
  const clearCart      = useCartStore((s) => s.clearCart);
  const totalPrice     = useCartStore((s) => s.getTotalPrice());
  const totalItems     = useCartStore((s) => s.getTotalItems());

  const [fullName,  setFullName]  = useState('');
  const [phone,     setPhone]     = useState('');
  const [address,   setAddress]   = useState('');
  const [landmark,  setLandmark]  = useState('');
  const [pincode,   setPincode]   = useState('');
  const [errors,    setErrors]    = useState<Record<string, string>>({});

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isCartOpen]);

  if (!mounted) return null;

  const handleCheckout = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = 'Full name is required';
    if (!phone.trim())    errs.phone    = 'Mobile number is required';
    if (!address.trim())  errs.address  = 'Delivery address is required';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});

    const PHONE = '919825806309';
    let msg = `*NEW ORDER — JJ Healthify* 🌿🛍️\n\n`;
    msg += `*Customer:*\n👤 ${fullName.trim()}\n📞 ${phone.trim()}\n📍 ${address.trim()}`;
    if (landmark.trim()) msg += `, Near ${landmark.trim()}`;
    if (pincode.trim())  msg += ` – ${pincode.trim()}`;
    msg += `\n\n*Order:*\n`;
    items.forEach((item) => {
      msg += `• ${item.product.name} (${item.selectedWeight}) × ${item.quantity} = ₹${item.selectedPrice * item.quantity}\n`;
    });
    msg += `\n💰 *Total: ₹${totalPrice}*\n🚚 Shipping: FREE\n\nPlease confirm my order. Thank you!`;

    window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
    clearCart();
    setCartOpen(false);
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setCartOpen(false)}
        className={`fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Panel */}
      <div className={`fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-md flex-col bg-chalk border-l border-stone-200 shadow-2xl transition-transform duration-300 ease-out ${
        isCartOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-stone-200 bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-leaf-600 stroke-[1.5]" />
            <h2 className="font-display text-lg font-semibold text-ink">
              Your Cart {totalItems > 0 && <span className="text-leaf-600">({totalItems})</span>}
            </h2>
          </div>
          <button onClick={() => setCartOpen(false)} className="p-1.5 text-stone-500 hover:text-ink transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-5">
          {items.length === 0 ? (
            <div className="flex h-3/4 flex-col items-center justify-center text-center">
              <div className="bg-leaf-50 border border-leaf-200 p-7 mb-4">
                <ShoppingBag className="h-10 w-10 text-leaf-300 stroke-[1]" />
              </div>
              <h3 className="font-display text-lg font-semibold text-ink">Your cart is empty</h3>
              <p className="mt-2 text-xs text-stone-500 max-w-xs leading-relaxed">
                Add some wholesome mamra, millets or crispy khakras to get started!
              </p>
              <button
                onClick={() => setCartOpen(false)}
                className="mt-6 bg-leaf-600 text-white px-7 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-leaf-700 transition-colors"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.selectedWeight}`}
                       className="flex gap-3 bg-white rounded-2xl border border-stone-200 p-3">
                    <div className="h-16 w-16 flex-shrink-0 bg-parchment p-1.5">
                      <img src={item.product.image} alt={item.product.name} className="h-full w-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-ink truncate">{item.product.name}</p>
                      <p className="text-[10px] text-leaf-600 font-semibold uppercase tracking-wider mt-0.5">
                        {item.selectedWeight}
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-stone-200 overflow-hidden">
                          <button onClick={() => updateQuantity(item.product.id, item.selectedWeight, item.quantity - 1)}
                                  className="px-2 py-1 text-stone-600 hover:bg-stone-100 transition-colors">
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2.5 text-xs font-bold text-ink">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, item.selectedWeight, item.quantity + 1)}
                                  className="px-2 py-1 text-stone-600 hover:bg-stone-100 transition-colors">
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-ink">₹{item.selectedPrice * item.quantity}</span>
                          <button onClick={() => removeItem(item.product.id, item.selectedWeight)}
                                  className="text-stone-400 hover:text-red-500 transition-colors">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery form */}
              <div className="bg-white border border-stone-200 p-4 space-y-3">
                <p className="text-[10px] font-bold uppercase tracking-widest text-leaf-600">Delivery Details</p>

                {[
                  { label: 'Full Name *', id: 'fullName', value: fullName, set: setFullName, type: 'text', placeholder: 'Your full name', error: errors.fullName },
                  { label: 'Mobile (WhatsApp) *', id: 'phone', value: phone, set: setPhone, type: 'tel', placeholder: '10-digit mobile number', error: errors.phone },
                ].map(({ label, id, value, set, type, placeholder, error }) => (
                  <div key={id}>
                    <label htmlFor={id} className="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 mb-1">{label}</label>
                    <input
                      type={type} id={id} value={value} placeholder={placeholder}
                      onChange={(e) => set(e.target.value)}
                      className={`w-full border px-3 py-2 text-xs focus:outline-none focus:border-leaf-400 transition-colors ${error ? 'border-red-400 bg-red-50' : 'border-stone-200 bg-parchment'}`}
                    />
                    {error && <p className="mt-1 text-[10px] text-red-500">{error}</p>}
                  </div>
                ))}

                <div>
                  <label htmlFor="address" className="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 mb-1">Address *</label>
                  <textarea
                    id="address" rows={2} value={address} placeholder="House/Flat No, Building, Street"
                    onChange={(e) => setAddress(e.target.value)}
                    className={`w-full border px-3 py-2 text-xs resize-none focus:outline-none focus:border-leaf-400 transition-colors ${errors.address ? 'border-red-400 bg-red-50' : 'border-stone-200 bg-parchment'}`}
                  />
                  {errors.address && <p className="mt-1 text-[10px] text-red-500">{errors.address}</p>}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Landmark', id: 'landmark', value: landmark, set: setLandmark, placeholder: 'Near temple…' },
                    { label: 'Pincode', id: 'pincode', value: pincode, set: setPincode, placeholder: '380001' },
                  ].map(({ label, id, value, set, placeholder }) => (
                    <div key={id}>
                      <label htmlFor={id} className="block text-[10px] font-semibold uppercase tracking-wider text-stone-500 mb-1">{label}</label>
                      <input
                        type="text" id={id} value={value} placeholder={placeholder}
                        onChange={(e) => set(e.target.value)}
                        className="w-full border border-stone-200 bg-parchment px-3 py-2 text-xs focus:outline-none focus:border-leaf-400 transition-colors"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-stone-200 bg-white p-5">
            <div className="space-y-1.5 mb-4">
              <div className="flex justify-between text-xs text-stone-500">
                <span>Subtotal</span><span>₹{totalPrice}</span>
              </div>
              <div className="flex justify-between text-xs text-leaf-600 font-semibold">
                <span>Shipping</span><span>FREE</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-ink border-t border-stone-100 pt-2">
                <span>Total</span><span>₹{totalPrice}</span>
              </div>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full flex items-center justify-center gap-2.5 bg-leaf-600 py-3.5 text-sm font-bold text-white uppercase tracking-wider hover:bg-leaf-700 transition-all hover:scale-[1.01] active:scale-[0.99] shadow-md"
            >
              <span>💬</span> Place Order via WhatsApp
            </button>
            <p className="mt-2.5 text-center text-[10px] text-stone-400 leading-relaxed">
              Your order details will be sent directly to our WhatsApp.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
