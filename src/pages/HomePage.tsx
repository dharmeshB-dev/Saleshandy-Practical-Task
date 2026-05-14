import { Link } from "react-router-dom";
import { useGetAllProductsQuery } from "../features/products/productsApi";
import { ErrorBanner } from "../components/ErrorBanner";
import { ProductCard } from "../components/ProductCard";
import { Spinner } from "../components/Spinner";

export function HomePage() {
  const { data, isLoading, isError, error, refetch } = useGetAllProductsQuery();

  const featured = data?.slice(0, 4) ?? [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <section className="grid gap-10 rounded-3xl bg-sage px-6 py-12 text-paper sm:grid-cols-2 sm:px-10 sm:py-16">
        <div className="flex flex-col justify-center gap-4">
          <p className="text-sm uppercase tracking-widest text-paper/70">Everyday essentials</p>
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Things you actually use, priced fairly.
          </h1>
          <p className="max-w-md text-paper/85">
            Browse electronics, clothing, and home goods. Cart and checkout are front-end only — this is a demo storefront
            wired to a public product API.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center rounded-xl bg-paper px-5 py-3 text-sm font-semibold text-sage shadow hover:bg-white"
            >
              Start shopping
            </Link>
            <Link
              to="/cart"
              className="inline-flex items-center justify-center rounded-xl border border-paper/40 px-5 py-3 text-sm font-semibold text-paper hover:bg-paper/10"
            >
              View cart
            </Link>
          </div>
        </div>
        <div className="hidden items-center justify-center sm:flex">
          <div className="relative h-64 w-64 rounded-full bg-paper/10 blur-3xl" aria-hidden />
          <p className="absolute max-w-xs text-center font-display text-2xl text-paper/90">Free shipping on orders over $50 — mock promo</p>
        </div>
      </section>

      <section className="mt-14">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Featured picks</h2>
            <p className="mt-1 text-sm text-ink/55">First few items from the catalogue — swap logic anytime.</p>
          </div>
          <Link to="/shop" className="text-sm font-medium text-clay hover:underline">
            See all
          </Link>
        </div>

        {isLoading ? <Spinner /> : null}
        {isError ? (
          <ErrorBanner
            message={"status" in error ? `Request failed (${error.status})` : "Could not load products."}
            onRetry={refetch}
          />
        ) : null}

        {!isLoading && !isError && featured.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : null}
      </section>
    </div>
  );
}
