import Link from "next/link";
import { shops } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900">
            🛍️ DrukBiz Mini
          </h1>
          <p className="mt-3 text-neutral-600">
            A tiny demo storefront platform — pick a shop below to see it in
            action.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {shops.map((shop) => (
            <Link
              key={shop.slug}
              href={`/store/${shop.slug}`}
              className="block rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:shadow-md hover:border-neutral-300"
            >
              <h2 className="text-lg font-semibold text-neutral-900">
                {shop.name}
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                {shop.description}
              </p>
              <span className="mt-4 inline-block text-sm font-medium text-blue-600">
                Visit shop →
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/dashboard"
            className="text-sm text-neutral-500 underline hover:text-neutral-800"
          >
            View seller dashboard →
          </Link>
        </div>
      </div>
    </main>
  );
}
