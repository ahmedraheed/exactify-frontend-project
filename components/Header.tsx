export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/95 py-6 shadow-sm shadow-slate-900/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Candy Store</p>
          <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Sweet Picks & Toy Kits</h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button className="rounded-full border border-slate-700 bg-slate-950/90 px-4 py-2 text-sm text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300">
            Search
          </button>
          <button className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
            Cart
          </button>
        </div>
      </div>
    </header>
  );
}
