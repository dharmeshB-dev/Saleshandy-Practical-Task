import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { removeLine, setQty } from "../features/cart/cartSlice";

export function CartPage() {
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-semibold text-ink">Your cart</h1>
        <p className="mt-3 text-ink/60">Nothing here yet.</p>
        <Link
          to="/shop"
          className="mt-6 inline-flex rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-paper hover:bg-ink/90"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">Your cart</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_320px]">
        <ul className="space-y-4">
          {items.map((line) => (
            <li
              key={line.productId}
              className="flex gap-4 rounded-2xl border border-mist bg-white p-4 shadow-sm"
            >
              <Link to={`/product/${line.productId}`} className="h-24 w-24 shrink-0 rounded-lg bg-mist/40 p-2">
                <img src={line.image} alt="" className="h-full w-full object-contain mix-blend-multiply" />
              </Link>
              <div className="min-w-0 flex-1">
                <Link to={`/product/${line.productId}`} className="font-medium text-ink hover:text-clay">
                  {line.title}
                </Link>
                <p className="mt-1 text-sm text-ink/50">${line.price.toFixed(2)} each</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <label className="flex items-center gap-2 text-sm text-ink/70">
                    Qty
                    <input
                      type="number"
                      min={1}
                      max={99}
                      value={line.qty}
                      onChange={(e) =>
                        dispatch(setQty({ productId: line.productId, qty: Number(e.target.value) || 1 }))
                      }
                      className="w-16 rounded-lg border border-mist px-2 py-1 text-sm"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => dispatch(removeLine(line.productId))}
                    className="text-sm text-clay hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <p className="shrink-0 text-sm font-semibold">${(line.price * line.qty).toFixed(2)}</p>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-2xl border border-mist bg-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-semibold text-ink">Summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-ink/70">
              <dt>Subtotal</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between text-ink/70">
              <dt>Shipping</dt>
              <dd>{subtotal >= 50 ? "Free" : "$5.00"}</dd>
            </div>
            <div className="border-t border-mist pt-3 font-semibold text-ink">
              <div className="flex justify-between">
                <dt>Total</dt>
                <dd>${(subtotal >= 50 ? subtotal : subtotal + 5).toFixed(2)}</dd>
              </div>
            </div>
          </dl>
          <p className="mt-3 text-xs text-ink/45">Shipping rule is fake — totals are for display only.</p>
          <Link
            to="/checkout"
            className="mt-6 flex w-full items-center justify-center rounded-xl bg-clay py-3 text-sm font-semibold text-white hover:bg-clay/90"
          >
            Checkout
          </Link>
          <Link to="/shop" className="mt-3 block text-center text-sm text-ink/60 hover:text-ink">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
