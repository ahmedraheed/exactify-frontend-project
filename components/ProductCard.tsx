import Image from 'next/image';
import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  onOpenModal: (product: Product) => void;
};

export default function ProductCard({ product, onOpenModal }: ProductCardProps) {
  // Try to use SVG for brand if it matches, else text
  const brandDisplay = product.brand === 'yaams' || product.brand === 'SCREAMERS' || product.brand === 'ZED' ? (
    <div className={`text-${product.brand === 'yaams' ? '[#44b8d7] font-sans font-black tracking-widest text-lg' : product.brand === 'SCREAMERS' ? 'red-600 font-black italic tracking-tighter text-xl' : 'red-600 font-black text-lg border-2 border-red-600 rounded-full p-1'}`}>
      {product.brand === 'yaams' ? <span className="text-[#e20b8e]">y</span> : null}
      {product.brand === 'yaams' ? <span className="text-[#f7941d]">a</span> : null}
      {product.brand === 'yaams' ? <span className="text-[#44b8d7]">a</span> : null}
      {product.brand === 'yaams' ? <span className="text-[#e20b8e]">m</span> : null}
      {product.brand === 'yaams' ? <span className="text-[#8cc63f]">s</span> : null}
      {product.brand !== 'yaams' ? product.brand : null}
    </div>
  ) : <span className="text-xl font-bold">{product.brand}</span>;

  return (
    <article dir="rtl" className="flex flex-col bg-white overflow-hidden shadow-sm h-full">
      <div className="px-5 pt-4 pb-2">
        <div className="flex items-start justify-between">
          {/* Label (First in DOM = Right in RTL) */}
          <span className="inline-flex items-center rounded-full bg-[#39b2a9] px-3 py-0.5 text-[0.7rem] font-bold text-white shadow-sm">
            {product.label}
          </span>
          {/* Brand Logo (Second in DOM = Left in RTL) */}
          <div className="flex-shrink-0">
             <div className="font-bold">{brandDisplay}</div>
          </div>
        </div>
      </div>

      <div className="flex justify-center px-4 py-4 h-52 items-center">
        <Image src={product.image} alt={product.name} width={200} height={200} className="max-h-full max-w-full object-contain cursor-pointer drop-shadow-md hover:scale-105 transition-transform duration-300" onClick={() => onOpenModal(product)} />
      </div>

      <div className="px-5 pb-5 text-center flex-grow flex flex-col justify-end">
        <h3 className="text-[1rem] font-black text-[#d61266] leading-tight uppercase mb-0.5">{product.name}</h3>
        {product.subtitle && (
          <h4 className="text-[1.15rem] font-black text-[#d61266] leading-tight mb-3">{product.subtitle}</h4>
        )}
        <div className="text-[0.75rem] font-black text-[#222222] mb-1">
           {product.details}
        </div>
        <div className="text-[0.75rem] font-black text-[#222222] mb-1">
           {product.weight}
        </div>
        <div className="text-[0.65rem] font-bold text-[#444444] mb-1">
           {product.kosher}
        </div>
        <div className="text-[0.7rem] font-black text-[#222222] mb-4">
           מק"ט {product.sku}
        </div>

        <div className="mt-auto flex justify-center">
          <button onClick={() => onOpenModal(product)} className="rounded-full bg-[#d61266] px-10 py-2 text-[0.95rem] font-bold text-white transition duration-200 hover:bg-[#b40c5f] shadow-md w-[80%] max-w-[200px]">
            צפה במוצר
          </button>
        </div>
      </div>
    </article>
  );
}
