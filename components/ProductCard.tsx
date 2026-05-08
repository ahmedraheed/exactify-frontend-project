import Image from 'next/image';
import type { Product } from '@/data/products';
import Button from '@/components/Button';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-slate-800/70 bg-slate-900/90 shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 hover:border-cyan-500/50">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.18),_transparent_20%)]" />
        <div className="relative px-6 pt-6">
          <span className="inline-flex rounded-full bg-slate-950/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
            {product.label}
          </span>
        </div>
        <div className="relative mx-auto flex h-56 w-full items-center justify-center pb-5 sm:h-64">
          <Image src={product.image} alt={product.name} width={260} height={260} className="h-full w-auto" />
        </div>
      </div>

      <div className="space-y-4 px-6 pb-6 pt-4 sm:px-7">
        <div className="flex items-center justify-between gap-3 text-sm text-slate-400">
          <span className="rounded-full bg-slate-800/80 px-3 py-1 text-slate-300">{product.category}</span>
          <span className="font-semibold text-cyan-300">{product.price}</span>
        </div>
        <div>
          <h3 className="text-xl font-semibold text-white">{product.name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">{product.description}</p>
        </div>
        <Button variant="secondary" className="w-full">View product</Button>
      </div>
    </article>
  );
}
