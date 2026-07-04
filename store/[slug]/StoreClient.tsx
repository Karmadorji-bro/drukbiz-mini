"use client";

import { useState } from "react";
import Link from "next/link";
import { Shop, Product, formatPrice } from "@/lib/data";

export default function StoreClient({ shop }: { shop: Shop }) {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function addToCart(product: Product) {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] ?? 0) + 1 }));
  }

  function removeFromCart(product: Product) {
    setCart((prev) => {
      const next = { ...prev };
      if (next[product.id] > 1) {
        next[product.id] -= 1;
      } else {
        delete next[product.id];
      }
      return next;
    });
  }

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => {
      const product = shop.products.find((p) => p.id === id);
      return product ? { product, qty } : null;
    })
    .filter(Boolean) as { product: Product; qty: number }[];

  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0
  );

  function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    // In a real app, this would call an API route or Supabase to save the order.
    // Here we just simulate it so you can see the full flow.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-neutral-50 flex items-center justify-center px-6">
        <div className="max-w-sm text-center bg-white border border-neutral-200 rounded-xl p-8 shadow-sm">
          <div className="text-4xl mb-4">✅</div>
          <h1 className="text-xl font-semibold text-neutral-900">
            Order placed!
          </h1>
          <p className="mt-2 text-sm text-neutral-500">
            Thanks {name}, {shop.name} will contact you at {phone} to confirm
            your order of {formatPrice(total)}.
          </p>
          <p className="mt-4 text-xs text-neutral-400">
            (This is a demo — no real order was saved. Wire this up to a
            database to make it real.)
          </p>
          <Link
            href={`/store/${shop.slug}`}
            className="mt-6 inline-block text-sm font-medium text-blue-600"
            onClick={() => {
              setSubmitted(false);
              setCart({});
              setName("");
              setPhone("");
            }}
          >
            ← Back to shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50 pb-32">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-sm text-neutral-500 hover:underline">
          ← All shops
        </Link>

        <div className="mt-4 mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">{shop.name}</h1>
          <p className="mt-2 text-neutral-600">{shop.description}</p>
          <p className="mt-1 text-sm text-neutral-400">📞 {shop.phone}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {shop.products.map((product) => {
            const qty = cart[product.id] ?? 0;
            return (
              <div
                key={product.id}
                className={`rounded-xl border p-5 bg-white shadow-sm ${
                  product.isAvailable
                    ? "border-neutral-200"
                    : "border-neutral-100 opacity-50"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="text-3xl">{product.emoji}</div>
                  {!product.isAvailable && (
                    <span className="text-xs font-medium text-neutral-400 bg-neutral-100 px-2 py-1 rounded">
                      Sold out
                    </span>
                  )}
                </div>
                <h3 className="mt-3 font-semibold text-neutral-900">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm text-neutral-500">
                  {product.description}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-medium text-neutral-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.isAvailable &&
                    (qty === 0 ? (
                      <button
                        onClick={() => addToCart(product)}
                        className="rounded-lg bg-neutral-900 text-white text-sm px-3 py-1.5 hover:bg-neutral-700"
                      >
                        Add
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => removeFromCart(product)}
                          className="w-7 h-7 rounded-lg border border-neutral-300 hover:bg-neutral-100"
                        >
                          −
                        </button>
                        <span className="text-sm w-4 text-center">{qty}</span>
                        <button
                          onClick={() => addToCart(product)}
                          className="w-7 h-7 rounded-lg border border-neutral-300 hover:bg-neutral-100"
                        >
                          +
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {cartItems.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 bg-white border-t border-neutral-200 shadow-lg">
          <div className="mx-auto max-w-3xl px-6 py-4">
            <details className="mb-3">
              <summary className="cursor-pointer text-sm font-medium text-neutral-700">
                {cartItems.reduce((n, i) => n + i.qty, 0)} item(s) — view order
              </summary>
              <ul className="mt-2 space-y-1">
                {cartItems.map(({ product, qty }) => (
                  <li
                    key={product.id}
                    className="flex justify-between text-sm text-neutral-600"
                  >
                    <span>
                      {qty} × {product.name}
                    </span>
                    <span>{formatPrice(product.price * qty)}</span>
                  </li>
                ))}
              </ul>
            </details>

            <form onSubmit={handleCheckout} className="flex flex-wrap gap-2 items-center">
              <input
                required
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 min-w-[140px] rounded-lg border border-neutral-300 px-3 py-2 text-sm"
              />
              <input
                required
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex-1 min-w-[140px] rounded-lg border border-neutral-300 px-3 py-2 text-sm"
              />
              <button
                type="submit"
                className="rounded-lg bg-neutral-900 text-white text-sm font-medium px-4 py-2 hover:bg-neutral-700 whitespace-nowrap"
              >
                Place order — {formatPrice(total)}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
