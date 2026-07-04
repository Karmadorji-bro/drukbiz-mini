import Link from "next/link";
import { shops, formatPrice } from "@/lib/data";

export default function DashboardPage() {
  const shop = shops[0]; // demo: just show the first shop's "dashboard"

  const availableCount = shop.products.filter((p) => p.isAvailable).length;

  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Link href="/" className="text-sm text-neutral-500 hover:underline">
          ← Home
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-neutral-900">
          {shop.name} — Dashboard
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          This is a read-only demo dashboard. In a real app, this is where a
          seller would add/edit products and manage orders.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-neutral-200 bg-white p-4">
            <div className="text-2xl font-semibold text-neutral-900">
              {shop.products.length}
            </div>
            <div className="text-xs text-neutral-500 mt-1">Total products</div>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-4">
            <div className="text-2xl font-semibold text-neutral-900">
              {availableCount}
            </div>
            <div className="text-xs text-neutral-500 mt-1">In stock</div>
          </div>
          <div className="rounded-xl border border-neutral-200 bg-white p-4">
            <div className="text-2xl font-semibold text-neutral-900">
              <Link
                href={`/store/${shop.slug}`}
                className="text-blue-600 hover:underline"
              >
                View →
              </Link>
            </div>
            <div className="text-xs text-neutral-500 mt-1">Live storefront</div>
          </div>
        </div>

        <h2 className="mt-10 mb-3 text-sm font-semibold text-neutral-700 uppercase tracking-wide">
          Products
        </h2>
        <div className="divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white overflow-hidden">
          {shop.products.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{product.emoji}</span>
                <div>
                  <div className="text-sm font-medium text-neutral-900">
                    {product.name}
                  </div>
                  <div className="text-xs text-neutral-500">
                    {formatPrice(product.price)}
                  </div>
                </div>
              </div>
              <span
                className={`text-xs font-medium px-2 py-1 rounded ${
                  product.isAvailable
                    ? "bg-green-100 text-green-700"
                    : "bg-neutral-100 text-neutral-500"
                }`}
              >
                {product.isAvailable ? "Available" : "Sold out"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
