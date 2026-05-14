import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useGetProductByIdQuery } from "../features/products/productsApi";
import { useAppDispatch } from "../app/hooks";
import { addOne } from "../features/cart/cartSlice";
import { ErrorBanner } from "../components/ErrorBanner";
import { Spinner } from "../components/Spinner";

export function ProductPage() {
  const { id } = useParams();
  const numId = Number(id);
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);

  const valid = Number.isFinite(numId) && numId > 0;
  const { data, isLoading, isError, error, refetch } = useGetProductByIdQuery(numId, { skip: !valid });

  function handleAdd() {
    if (!data) return;
    dispatch(
      addOne({
        productId: data.id,
        title: data.title,
        price: data.price,
        image: data.image,
      })
    );
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  }

  if (!valid) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-ink/70">Invalid product link.</p>
        <Link to="/shop" className="mt-4 inline-block text-sm font-medium text-clay hover:underline">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {isLoading ? <Spinner /> : null}
      {isError ? (
        <ErrorBanner
          message={"status" in error ? `Request failed (${error.status})` : "Could not load this product."}
          onRetry={refetch}
        />
      ) : null}

      {data ? (
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex items-center justify-center rounded-3xl border border-mist bg-white p-8 lg:p-12">
            <img src={data.image} alt="" className="max-h-96 w-full object-contain mix-blend-multiply" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-wide text-sage">{data.category}</p>
            <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">{data.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <p className="text-3xl font-semibold">${data.price.toFixed(2)}</p>
              <p className="text-sm text-ink/55">
                ★ {data.rating.rate.toFixed(1)} · {data.rating.count} reviews
              </p>
            </div>
            <p className="mt-6 leading-relaxed text-ink/75">{data.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="rounded-xl bg-ink px-6 py-3 text-sm font-semibold text-paper shadow hover:bg-ink/90"
              >
                Add to cart
              </button>
              <Link to="/cart" className="rounded-xl border border-mist bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-ink/20">
                View cart
              </Link>
              {added ? <span className="text-sm text-sage">Added ✓</span> : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
