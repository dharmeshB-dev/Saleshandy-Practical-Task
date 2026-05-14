import { Link } from "react-router-dom";
import { ProductCartControls } from "./ProductCartControls";
import type { Product } from "../types";

type Props = {
  product: Product;
};

export function ProductCard({ product }: Props) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-mist bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link to={`/product/${product.id}`} className="block aspect-square bg-mist/50 p-6">
        <img
          src={product.image}
          alt=""
          className="mx-auto h-full max-h-48 w-full object-contain mix-blend-multiply transition group-hover:scale-[1.03]"
          loading="lazy"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs uppercase tracking-wide text-sage">{product.category}</p>
        <Link to={`/product/${product.id}`} className="font-display text-lg font-semibold leading-snug text-ink hover:text-clay">
          {product.title}
        </Link>
        <div className="mt-auto flex items-center justify-between pt-2">
          <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
          <p className="text-xs text-ink/50">
            ★ {product.rating.rate.toFixed(1)} ({product.rating.count})
          </p>
        </div>

        <ProductCartControls
          productId={product.id}
          title={product.title}
          price={product.price}
          image={product.image}
          size="sm"
          stopPropagation
        />
      </div>
    </article>
  );
}
