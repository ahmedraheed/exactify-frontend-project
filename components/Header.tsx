export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-900/90 py-6 shadow-sm shadow-slate-900/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">Frontend Project</p>
          <h1 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">Next.js + Tailwind + Redux</h1>
        </div>
        <div className="rounded-2xl bg-slate-800 px-4 py-2 text-sm text-slate-300">Pages Router • Responsive UI</div>
      </div>
    </header>
  );
}
