export function Footer() {
  return (
    <footer className="mt-auto border-t border-mist bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-ink/60 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>Demo store — products from Fake Store API. No real payments.</p>
        <p className="text-ink/40">Built for a take-home exercise · {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
