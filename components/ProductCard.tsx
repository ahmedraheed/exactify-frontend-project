import Image from 'next/image';
import type { Product } from '@/data/products';

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:shadow-2xl hover:-translate-y-2">
      {/* Badge Section */}
      <div className="relative bg-white px-6 pt-6">
        <div className="flex items-center justify-between">
          <div className="h-8 w-16 rounded bg-slate-200" /> {/* Brand logo placeholder */}
          <span className="inline-flex rounded-full bg-teal-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
            {product.label}
          </span>
        </div>
      </div>

      {/* Image Section */}
      <div className="flex justify-center bg-white px-6 py-8">
        <Image src={product.image} alt={product.name} width={200} height={200} className="h-48 w-auto object-contain" />
      </div>

      {/* Content Section */}
      <div className="space-y-4 px-6 pb-6">
        <div>
          <h3 className="text-center text-2xl font-bold tracking-tight text-pink-600">{product.name}</h3>
        </div>

        <p className="text-center text-sm leading-6 text-slate-700">{product.description}</p>

        <div className="space-y-2 border-t border-slate-100 pt-4 text-center text-xs text-slate-600">
          <p>כל התיבה כוללת: 14 יח' במ"א (14) | 50' גובה | 6 דוגריום בקופסה</p>
          <p className="font-semibold">משקל קופסה: 2.24 גרם</p>
          <p>SKU: 692102235010573</p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-lg font-bold text-slate-900">{product.price}</span>
          <button className="flex-1 rounded-full bg-pink-600 px-6 py-3 text-sm font-bold text-white transition duration-200 hover:bg-pink-700 hover:shadow-lg">
            צפה במוצר
          </button>
        </div>
      </div>
    </article>
  );
}
