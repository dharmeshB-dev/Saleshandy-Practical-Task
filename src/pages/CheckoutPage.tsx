import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { clearCart } from "../features/cart/cartSlice";
import type { ShippingForm } from "../types";

const emptyForm: ShippingForm = {
  fullName: "",
  email: "",
  address1: "",
  city: "",
  postalCode: "",
};

export function CheckoutPage() {
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();
  const [form, setForm] = useState<ShippingForm>(emptyForm);
  const [done, setDone] = useState(false);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = subtotal >= 50 ? 0 : 5;
  const total = subtotal + shipping;

  function update<K extends keyof ShippingForm>(key: K, value: ShippingForm[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!items.length) return;
    dispatch(clearCart());
    setDone(true);
  }

  if (done) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center sm:px-6">
        <div className="rounded-3xl border border-mist bg-white px-6 py-12 shadow-sm">
          <p className="font-display text-2xl font-semibold text-ink">Order placed</p>
          <p className="mt-3 text-sm text-ink/65">
            Thanks{form.fullName ? `, ${form.fullName.split(" ")[0]}` : ""}. This is a mock checkout — no charge was made
            and nothing ships.
          </p>
          <Link to="/shop" className="mt-8 inline-flex rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-paper hover:bg-ink/90">
            Keep browsing
          </Link>
        </div>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-3xl font-semibold text-ink">Checkout</h1>
        <p className="mt-3 text-ink/60">Your cart is empty.</p>
        <Link to="/shop" className="mt-6 inline-block text-sm font-medium text-clay hover:underline">
          Go to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold text-ink">Checkout</h1>
      <p className="mt-2 text-sm text-ink/55">Fill in details — submit clears the cart and shows a confirmation screen.</p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_340px]">
        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-mist bg-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-semibold text-ink">Shipping</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm sm:col-span-2">
              <span className="text-ink/65">Full name</span>
              <input
                required
                value={form.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                className="mt-1 w-full rounded-xl border border-mist px-3 py-2.5 text-sm outline-none ring-clay/25 focus:ring-2"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="text-ink/65">Email</span>
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="mt-1 w-full rounded-xl border border-mist px-3 py-2.5 text-sm outline-none ring-clay/25 focus:ring-2"
              />
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="text-ink/65">Address</span>
              <input
                required
                value={form.address1}
                onChange={(e) => update("address1", e.target.value)}
                className="mt-1 w-full rounded-xl border border-mist px-3 py-2.5 text-sm outline-none ring-clay/25 focus:ring-2"
              />
            </label>
            <label className="block text-sm">
              <span className="text-ink/65">City</span>
              <input
                required
                value={form.city}
                onChange={(e) => update("city", e.target.value)}
                className="mt-1 w-full rounded-xl border border-mist px-3 py-2.5 text-sm outline-none ring-clay/25 focus:ring-2"
              />
            </label>
            <label className="block text-sm">
              <span className="text-ink/65">Postal code</span>
              <input
                required
                value={form.postalCode}
                onChange={(e) => update("postalCode", e.target.value)}
                className="mt-1 w-full rounded-xl border border-mist px-3 py-2.5 text-sm outline-none ring-clay/25 focus:ring-2"
              />
            </label>
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-ink py-3 text-sm font-semibold text-paper hover:bg-ink/90 sm:w-auto sm:px-10"
          >
            Place order
          </button>
        </form>

        <aside className="h-fit rounded-2xl border border-mist bg-white p-6 shadow-sm">
          <h2 className="font-display text-lg font-semibold text-ink">Order</h2>
          <ul className="mt-4 max-h-64 space-y-3 overflow-auto text-sm">
            {items.map((i) => (
              <li key={i.productId} className="flex justify-between gap-3 text-ink/80">
                <span className="line-clamp-2">
                  {i.title} × {i.qty}
                </span>
                <span className="shrink-0 font-medium text-ink">${(i.price * i.qty).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-mist pt-4 text-sm">
            <div className="flex justify-between text-ink/70">
              <dt>Subtotal</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between text-ink/70">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</dd>
            </div>
            <div className="flex justify-between font-semibold text-ink">
              <dt>Total</dt>
              <dd>${total.toFixed(2)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
