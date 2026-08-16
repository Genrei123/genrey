"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

type Category = "Apparel" | "Footwear" | "Accessories" | "Home";

interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  blurb: string;
  gradient: string;
}

const PRODUCTS: Product[] = [
  { id: "ridge-overshirt", name: "Ridge Overshirt", category: "Apparel", price: 128, blurb: "Brushed cotton twill, boxy fit", gradient: "from-amber-200 to-orange-400" },
  { id: "cove-crewneck", name: "Cove Crewneck", category: "Apparel", price: 86, blurb: "Heavyweight fleece, garment-dyed", gradient: "from-teal-200 to-cyan-500" },
  { id: "trail-low", name: "Trail Low Sneaker", category: "Footwear", price: 154, blurb: "Suede upper, recycled sole", gradient: "from-stone-200 to-stone-500" },
  { id: "basin-sandal", name: "Basin Sandal", category: "Footwear", price: 72, blurb: "Molded footbed, adjustable strap", gradient: "from-rose-200 to-rose-400" },
  { id: "woven-tote", name: "Woven Tote", category: "Accessories", price: 64, blurb: "Hand-woven raffia, leather trim", gradient: "from-lime-200 to-green-500" },
  { id: "brass-cuff", name: "Brass Cuff", category: "Accessories", price: 48, blurb: "Solid brass, brushed finish", gradient: "from-yellow-200 to-amber-500" },
  { id: "ember-lamp", name: "Ember Table Lamp", category: "Home", price: 96, blurb: "Blown glass, dimmable warm LED", gradient: "from-orange-200 to-red-400" },
  { id: "linen-throw", name: "Linen Throw", category: "Home", price: 58, blurb: "Stonewashed European linen", gradient: "from-sky-200 to-indigo-400" },
];

const CATEGORIES: Array<Category | "All"> = ["All", "Apparel", "Footwear", "Accessories", "Home"];

const CATEGORY_ICON: Record<Category, React.ReactNode> = {
  Apparel: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 4 4 7l2 3 2-1.5V20h8V8.5L18 10l2-3-4-3-2 2h-4L8 4Z" />
    </svg>
  ),
  Footwear: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 17c0-2 1.5-3 3-4l4-3.5c1-1 2-1.5 3-1.5h3c2 0 4 1.8 4 4v1.5c0 .8.5 1.3 1.3 1.6l1.7.6V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2Z" />
      <path strokeLinecap="round" d="M3 17h18" />
    </svg>
  ),
  Accessories: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 9V7a5 5 0 0 1 10 0v2" />
      <rect x="4" y="9" width="16" height="11" rx="2" />
    </svg>
  ),
  Home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 11 12 4l8 7" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 10v9a1 1 0 0 0 1 1h3v-5h4v5h3a1 1 0 0 0 1-1v-9" />
    </svg>
  ),
};

function formatPrice(value: number): string {
  return `$${value.toFixed(2)}`;
}

export default function StorefrontDemo() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<{ items: Array<{ product: Product; qty: number }>; total: number } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMessage(null), 1800);
  };

  const addToCart = (product: Product) => {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] ?? 0) + 1 }));
    showToast(`Added "${product.name}" to cart`);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = (prev[id] ?? 0) + delta;
      if (next <= 0) {
        const { [id]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: next };
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const { [id]: _removed, ...rest } = prev;
      return rest;
    });
  };

  const cartEntries = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id)!, qty }))
        .filter((entry) => entry.product),
    [cart]
  );

  const cartCount = cartEntries.reduce((sum, entry) => sum + entry.qty, 0);
  const cartTotal = cartEntries.reduce((sum, entry) => sum + entry.qty * entry.product.price, 0);

  const visibleProducts =
    activeCategory === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeCategory);

  const handleCheckout = () => {
    if (cartEntries.length === 0) return;
    setPlacedOrder({ items: cartEntries, total: cartTotal });
    setCart({});
  };

  const closeCart = () => {
    setCartOpen(false);
    setPlacedOrder(null);
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] font-[family-name:var(--font-store-body)] text-[#28211a]">
      {/* Minimal exit affordance — this route deliberately has none of the portfolio's own chrome */}
      <Link
        href="/sample-work"
        className="fixed left-3 top-3 z-[60] inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#28211a] shadow-sm backdrop-blur transition-colors hover:bg-white"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Exit demo
      </Link>

      <header className="sticky top-0 z-40 border-b border-black/5 bg-[#faf7f2]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
          <span className="font-[family-name:var(--font-store-display)] text-2xl font-semibold tracking-tight">
            NOVA
          </span>

          <nav className="hidden gap-8 text-sm font-medium text-[#28211a]/70 md:flex">
            <a href="#shop" className="transition-colors hover:text-[#28211a]">Shop</a>
            <a href="#collections" className="transition-colors hover:text-[#28211a]">Collections</a>
            <a href="#about" className="transition-colors hover:text-[#28211a]">About</a>
          </nav>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold transition-colors hover:border-black/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l3-8H5.4M7 13L5.4 5M7 13l-2.3 4.6A1 1 0 0 0 5.6 19H17M17 19a2 2 0 1 0 4 0 2 2 0 0 0-4 0ZM7 19a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z" />
            </svg>
            Cart
            {cartCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c2410c] text-xs font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
        <span className="inline-flex items-center rounded-full bg-[#c2410c]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#c2410c]">
          New season
        </span>
        <h1 className="mt-5 max-w-xl font-[family-name:var(--font-store-display)] text-5xl font-semibold leading-tight sm:text-6xl">
          Everyday goods, made to last.
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-[#28211a]/70">
          Small-batch apparel, footwear, and home goods — honest materials, no unnecessary noise.
        </p>
        <a
          href="#shop"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#28211a] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
        >
          Shop new arrivals
        </a>
      </section>

      <section id="shop" className="mx-auto max-w-6xl px-6 pb-24 sm:px-10">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === category
                  ? "border-[#28211a] bg-[#28211a] text-white"
                  : "border-black/10 bg-white text-[#28211a]/70 hover:border-black/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white transition-shadow hover:shadow-lg"
            >
              <div
                className={`flex aspect-square items-center justify-center bg-gradient-to-br text-[#28211a]/40 ${product.gradient}`}
              >
                {CATEGORY_ICON[product.category]}
              </div>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-[#28211a]/40">{product.category}</p>
                <h3 className="mt-1 font-[family-name:var(--font-store-display)] text-lg font-semibold">
                  {product.name}
                </h3>
                <p className="mt-1 flex-1 text-xs text-[#28211a]/60">{product.blurb}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-semibold">{formatPrice(product.price)}</span>
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="rounded-full bg-[#28211a] px-3 py-1.5 text-xs font-semibold text-white transition-transform hover:scale-105 active:scale-95"
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer id="about" className="border-t border-black/5 bg-white py-10">
        <div className="mx-auto max-w-6xl px-6 text-center text-xs text-[#28211a]/50 sm:px-10">
          NOVA is a demo storefront built to showcase frontend work — part of{" "}
          <Link href="/" className="underline underline-offset-2 hover:text-[#28211a]">
            Genrey Cristobal&apos;s
          </Link>{" "}
          portfolio. Not a real store — checkout won&apos;t charge you anything.
        </div>
      </footer>

      {/* Cart drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          cartOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/30"
          onClick={closeCart}
          aria-hidden="true"
        />
        <div
          className={`absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-[#faf7f2] shadow-2xl transition-transform duration-300 ${
            cartOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between border-b border-black/5 px-6 py-5">
            <h2 className="font-[family-name:var(--font-store-display)] text-xl font-semibold">
              {placedOrder ? "Order placed" : "Your cart"}
            </h2>
            <button
              type="button"
              onClick={closeCart}
              aria-label="Close cart"
              className="rounded-full p-1.5 text-[#28211a]/50 transition-colors hover:bg-black/5 hover:text-[#28211a]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5">
            {placedOrder ? (
              <div>
                <p className="text-sm text-[#28211a]/70">
                  Thanks for trying the demo — here&apos;s what a confirmation would look like.
                </p>
                <div className="mt-5 space-y-3">
                  {placedOrder.items.map(({ product, qty }) => (
                    <div key={product.id} className="flex justify-between text-sm">
                      <span>
                        {product.name} <span className="text-[#28211a]/40">× {qty}</span>
                      </span>
                      <span className="font-medium">{formatPrice(product.price * qty)}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex justify-between border-t border-black/10 pt-4 text-sm font-semibold">
                  <span>Total</span>
                  <span>{formatPrice(placedOrder.total)}</span>
                </div>
              </div>
            ) : cartEntries.length === 0 ? (
              <p className="text-sm text-[#28211a]/50">Your cart is empty.</p>
            ) : (
              <div className="space-y-4">
                {cartEntries.map(({ product, qty }) => (
                  <div key={product.id} className="flex gap-3">
                    <div
                      className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-[#28211a]/40 ${product.gradient}`}
                    >
                      <div className="h-6 w-6">{CATEGORY_ICON[product.category]}</div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold leading-tight">{product.name}</p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="shrink-0 text-xs text-[#28211a]/40 transition-colors hover:text-[#c2410c]"
                        >
                          Remove
                        </button>
                      </div>
                      <p className="text-xs text-[#28211a]/50">{formatPrice(product.price)}</p>
                      <div className="mt-2 inline-flex items-center gap-3 rounded-full border border-black/10 px-2 py-1">
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-5 w-5 items-center justify-center text-sm font-semibold text-[#28211a]/60 hover:text-[#28211a]"
                        >
                          −
                        </button>
                        <span className="w-4 text-center text-xs font-semibold">{qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="flex h-5 w-5 items-center justify-center text-sm font-semibold text-[#28211a]/60 hover:text-[#28211a]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-black/5 px-6 py-5">
            {placedOrder ? (
              <button
                type="button"
                onClick={closeCart}
                className="w-full rounded-full bg-[#28211a] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              >
                Continue shopping
              </button>
            ) : (
              <>
                <div className="mb-4 flex justify-between text-sm font-semibold">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  disabled={cartEntries.length === 0}
                  className="w-full rounded-full bg-[#28211a] py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                >
                  Checkout
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Toast */}
      <div
        className={`fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-[#28211a] px-4 py-2.5 text-sm font-medium text-white shadow-lg transition-all duration-300 ${
          toastMessage ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </div>
  );
}
