import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  useGetAllProductsQuery,
  useGetByCategoryQuery,
  useGetCategoriesQuery,
} from "../features/products/productsApi";
import { ErrorBanner } from "../components/ErrorBanner";
import { ProductCard } from "../components/ProductCard";
import { Spinner } from "../components/Spinner";

export function ShopPage() {
  const [params, setParams] = useSearchParams();
  const catFromUrl = params.get("cat") ?? "";

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"default" | "price-asc" | "price-desc" | "rating">("default");

  const { data: categories, isError: catErr } = useGetCategoriesQuery();

  const allQ = useGetAllProductsQuery(undefined, { skip: Boolean(catFromUrl) });
  const catQ = useGetByCategoryQuery(catFromUrl, { skip: !catFromUrl });

  const active = catFromUrl ? catQ : allQ;
  const { data, isLoading, isError, error, refetch } = active;

  const filtered = useMemo(() => {
    let list = data ?? [];
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter((p) => p.title.toLowerCase().includes(q));
    }
    const copy = [...list];
    if (sort === "price-asc") copy.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") copy.sort((a, b) => b.price - a.price);
    if (sort === "rating") copy.sort((a, b) => b.rating.rate - a.rating.rate);
    return copy;
  }, [data, search, sort]);

  function pickCategory(c: string) {
    if (!c) {
      params.delete("cat");
    } else {
      params.set("cat", c);
    }
    setParams(params, { replace: true });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-ink">Shop</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink/60">
          Filter by category, search titles, sort by price or rating. Data loads from{" "}
          <span className="font-medium text-ink/80">fakestoreapi.com</span>.
        </p>
      </header>

      {catErr ? <p className="mb-4 text-sm text-red-700">Categories failed to load — you can still browse all products.</p> : null}

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start">
        <aside className="lg:w-56 lg:shrink-0">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink/45">Category</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => pickCategory("")}
              className={[
                "rounded-full border px-3 py-1.5 text-sm",
                !catFromUrl ? "border-ink bg-ink text-paper" : "border-mist bg-white text-ink hover:border-ink/30",
              ].join(" ")}
            >
              All
            </button>
            {(categories ?? []).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => pickCategory(c)}
                className={[
                  "rounded-full border px-3 py-1.5 text-sm capitalize",
                  catFromUrl === c ? "border-ink bg-ink text-paper" : "border-mist bg-white text-ink hover:border-ink/30",
                ].join(" ")}
              >
                {c}
              </button>
            ))}
          </div>
        </aside>

        <div className="min-w-0 flex-1 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="search"
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-mist bg-white px-4 py-2.5 text-sm outline-none ring-clay/30 focus:ring-2 sm:max-w-md"
            />
            <label className="flex items-center gap-2 text-sm text-ink/70">
              <span className="shrink-0">Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
                className="rounded-lg border border-mist bg-white px-3 py-2 text-sm text-ink"
              >
                <option value="default">Default</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="rating">Rating</option>
              </select>
            </label>
          </div>

          {isLoading ? <Spinner label="Fetching products" /> : null}
          {isError ? (
            <ErrorBanner
              message={"status" in error ? `Request failed (${error.status})` : "Could not load products."}
              onRetry={refetch}
            />
          ) : null}

          {!isLoading && !isError ? (
            <p className="text-sm text-ink/50">
              Showing <span className="font-medium text-ink">{filtered.length}</span> items
              {catFromUrl ? (
                <>
                  {" "}
                  in <span className="capitalize text-ink">{catFromUrl}</span>
                </>
              ) : null}
            </p>
          ) : null}

          {!isLoading && !isError && filtered.length === 0 ? (
            <p className="rounded-xl border border-dashed border-mist bg-white px-4 py-8 text-center text-sm text-ink/55">
              No matches. Try another search or category.
            </p>
          ) : null}

          {!isLoading && !isError && filtered.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
