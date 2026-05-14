import type { MouseEvent } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { addOne, removeLine, setQty } from "../features/cart/cartSlice";

export type ProductCartControlsProps = {
  productId: number;
  title: string;
  price: number;
  image: string;
  /** Grid cards use `sm`; product detail uses `lg`. */
  size?: "sm" | "lg";
  /** Use on cards so quantity taps do not bubble to parent links. */
  stopPropagation?: boolean;
};

export function ProductCartControls({
  productId,
  title,
  price,
  image,
  size = "sm",
  stopPropagation = false,
}: ProductCartControlsProps) {
  const dispatch = useAppDispatch();
  const qty =
    useAppSelector((s) => s.cart.items.find((i) => i.productId === productId)?.qty) ?? 0;

  function addToCart() {
    dispatch(addOne({ productId, title, price, image }));
  }

  function wrapStop(fn: () => void) {
    return (e: MouseEvent<HTMLButtonElement>) => {
      if (stopPropagation) {
        e.preventDefault();
        e.stopPropagation();
      }
      fn();
    };
  }

  function decrement() {
    if (qty <= 1) {
      dispatch(removeLine(productId));
    } else {
      dispatch(setQty({ productId, qty: qty - 1 }));
    }
  }

  const stepperBtn =
    size === "lg"
      ? "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-mist bg-white text-xl font-medium leading-none text-ink hover:border-ink/25 hover:bg-mist/60 disabled:opacity-40 sm:h-12 sm:w-12"
      : "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-mist bg-white text-lg font-medium leading-none text-ink hover:border-ink/25 hover:bg-mist/60 disabled:opacity-40";

  const addButtonClass =
    size === "lg"
      ? "rounded-xl bg-ink px-8 py-3.5 text-sm font-semibold text-paper shadow hover:bg-ink/90 sm:text-base"
      : "w-full rounded-xl bg-ink py-2.5 text-sm font-semibold text-paper hover:bg-ink/90";

  const shell = size === "lg" ? "max-w-md gap-3 rounded-2xl border border-mist bg-mist/30 p-2" : "gap-2 rounded-xl border border-mist bg-mist/30 p-1";

  const countText = size === "lg" ? "text-2xl font-semibold tabular-nums" : "text-base font-semibold tabular-nums";
  const labelText = size === "lg" ? "text-xs uppercase tracking-wide text-ink/45" : "text-xs uppercase tracking-wide text-ink/45";

  return (
    <div
      className={size === "lg" ? "flex flex-col gap-3" : "pt-1"}
      onClick={stopPropagation ? (e) => e.stopPropagation() : undefined}
    >
      {qty === 0 ? (
        <button type="button" onClick={wrapStop(() => addToCart())} className={addButtonClass}>
          Add to cart
        </button>
      ) : (
        <div className={`flex items-center ${shell}`}>
          <button
            type="button"
            className={stepperBtn}
            aria-label={qty <= 1 ? "Remove from cart" : "Decrease quantity"}
            onClick={wrapStop(decrement)}
          >
            −
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p className={`${countText} text-ink`}>{qty}</p>
          </div>
          <button
            type="button"
            className={stepperBtn}
            aria-label="Increase quantity"
            disabled={qty >= 99}
            onClick={wrapStop(() => addToCart())}
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}
