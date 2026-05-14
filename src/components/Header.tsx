import { Link, NavLink } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

function cartCount(items: { qty: number }[]) {
  return items.reduce((n, i) => n + i.qty, 0);
}

export function Header() {
  const count = useAppSelector((s) => cartCount(s.cart.items));

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    [
      "rounded-md px-3 py-2 text-sm font-medium transition-colors",
      isActive ? "bg-ink text-paper" : "text-ink/70 hover:bg-mist hover:text-ink",
    ].join(" ");

  return (
    <header className="border-b border-mist bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight text-ink">
          Northline Goods
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/shop" className={linkClass}>
            Shop
          </NavLink>
          <NavLink to="/cart" className={linkClass}>
            Cart
            {count > 0 ? (
              <span className="ml-1.5 inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-clay px-1 text-xs text-white">
                {count > 99 ? "99+" : count}
              </span>
            ) : null}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
