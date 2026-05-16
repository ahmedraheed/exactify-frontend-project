import Image from 'next/image';
import type { Product } from '../data/products';
import { useEffect } from 'react';

type ProductModalProps = {
  product: Product;
  onClose: () => void;
};

export default function ProductModal({ product, onClose }: ProductModalProps) {
  // Close on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Brand display (text or styled)
  const brandDisplay = product.brand === 'yaams' || product.brand === 'SCREAMERS' || product.brand === 'ZED' ? (
    <div className={`text-${product.brand === 'yaams' ? '[#44b8d7] font-sans font-black tracking-widest text-3xl' : product.brand === 'SCREAMERS' ? 'red-600 font-black italic tracking-tighter text-3xl' : 'red-600 font-black text-3xl border-4 border-red-600 rounded-full p-2'}`}>
      {product.brand === 'yaams' ? <span className="text-[#e20b8e]">y</span> : null}
      {product.brand === 'yaams' ? <span className="text-[#f7941d]">a</span> : null}
      {product.brand === 'yaams' ? <span className="text-[#44b8d7]">a</span> : null}
      {product.brand === 'yaams' ? <span className="text-[#e20b8e]">m</span> : null}
      {product.brand === 'yaams' ? <span className="text-[#8cc63f]">s</span> : null}
      {product.brand !== 'yaams' ? product.brand : null}
    </div>
  ) : <span className="text-3xl font-bold">{product.brand}</span>;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div dir="rtl" className="relative w-full max-w-[800px] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in zoom-in duration-300 z-10 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="bg-[#3eb4b1] w-full px-6 py-4 flex items-center justify-between">
          {/* Close button */}
          <button 
            onClick={onClose}
            className="text-white hover:bg-white/20 p-2 rounded-full transition-colors flex items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Title */}
          <div className="text-left flex flex-col items-end">
            <h2 className="text-white text-xl font-bold">{product.name}</h2>
            <div className="text-white/90 text-sm font-semibold flex items-center gap-1 mt-1">
              <span>{product.brand.toUpperCase()}</span>
              <span>|</span>
              <span>700 גרם</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex flex-col md:flex-row p-8 pb-4">
          
          {/* Left Column (Details) */}
          <div className="w-full md:w-1/2 flex flex-col pl-4 md:pl-8 space-y-4">
            
            <div className="border-b border-[#3eb4b1]/30 pb-3">
              <div className="text-[#d30e66] text-sm font-bold">מותג</div>
              <div className="text-black font-bold text-lg">{product.brand.toUpperCase()}</div>
            </div>

            <div className="border-b border-[#3eb4b1]/30 pb-3">
              <div className="text-[#d30e66] text-sm font-bold">גורם אריזה</div>
              <div className="text-black font-bold text-sm mt-1">{product.details} | {product.weight}</div>
            </div>

            <div className="border-b border-[#3eb4b1]/30 pb-3">
              <div className="text-[#d30e66] text-sm font-bold">מק"ט</div>
              <div className="flex items-center justify-between mt-1">
                 <div className="text-black font-bold text-sm">{product.sku}</div>
                 {/* Fake Barcode */}
                 <div className="flex flex-col items-center">
                    <div className="flex h-8 w-24 items-end justify-between bg-white overflow-hidden border-t-2 border-l-2 border-r-2 border-black pt-1 px-1">
                      {[...Array(20)].map((_, i) => (
                        <div key={i} className={`bg-black h-full ${i % 3 === 0 ? 'w-0.5' : i % 2 === 0 ? 'w-1' : 'w-px'}`} />
                      ))}
                    </div>
                    <div className="text-[0.4rem] tracking-widest font-mono">6 921823 510597</div>
                 </div>
              </div>
            </div>

            <div className="border-b border-[#3eb4b1]/30 pb-3">
              <div className="text-[#d30e66] text-sm font-bold">כשרות</div>
              <div className="text-black font-bold text-sm mt-1">
                 כשר פרווה<br/>
                 {product.kosher}<br/>
                 ובאישור הרבנות הראשית לישראל
              </div>
            </div>

            <div className="border-b border-[#3eb4b1]/30 pb-3">
              <div className="text-[#d30e66] text-sm font-bold">ארץ ייצור</div>
              <div className="text-black font-bold text-sm mt-1">{product.countryOfOrigin || 'סין'}</div>
            </div>

          </div>

          {/* Right Column (Image) */}
          <div className="w-full md:w-1/2 flex flex-col items-center pt-6 md:pt-0">
            <div className="w-full flex justify-end px-4">
              {brandDisplay}
            </div>
            
            <div className="flex-grow flex items-center justify-center p-6">
               <Image src={product.image} alt={product.name} width={300} height={300} className="max-w-full h-auto object-contain drop-shadow-xl" />
            </div>
            
            {/* Carousel Dots */}
            <div className="flex justify-center items-center gap-3 mt-4">
               <div className="w-4 h-4 rounded-full bg-[#d30e66]"></div>
               <div className="w-4 h-4 rounded-full border border-[#d30e66]"></div>
               <div className="w-4 h-4 rounded-full border border-[#d30e66]"></div>
            </div>
          </div>
        </div>

        {/* Accordions */}
        <div className="px-8 mt-4 space-y-2">
           {[
             'סימון בריאותי (אלרגנים)',
             'רכיבים',
             'מכיל',
             'ערכים תזונתיים 100 גרם'
           ].map((title, i) => (
             <div key={i} className="flex items-center justify-between bg-gradient-to-l from-[#50c4c2] to-teal-50 px-6 py-3 cursor-pointer">
                <span className="text-[#d30e66] font-bold text-lg">{title}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#d30e66]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
             </div>
           ))}
        </div>

        {/* Footer Disclaimer */}
        <div className="px-10 py-6 text-center text-slate-500 text-[0.8rem] leading-snug">
           הנתונים המדויקים מופיעים על גבי המוצר, אין להסתמך על הפירוט המופיע באתר, יתכנו טעויות או אי התאמות, יש לקרוא את המופיע על גבי אריזת המוצר לפני השימוש. התמונות והתאריכים המופיעים הינם להמחשה בלבד ואין להסתמך עליהם.
        </div>

      </div>
    </div>
  );
}
