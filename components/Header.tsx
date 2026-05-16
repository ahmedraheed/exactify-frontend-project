'use client';

import Image from 'next/image';

const categories = [
  'ממתקים בשקל',
  'מרשמלו',
  'שוקולדים',
  'שטיחים וליקריצים',
  "מסטיקים וג'ליבינס",
  'סוכריות גומי',
  'ממתקי ילדים',
  'כל הממתקים',
];

type HeaderProps = {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
};

export default function Header({ searchQuery, setSearchQuery }: HeaderProps) {

  return (
    <header dir="rtl" className="w-full relative z-10 font-sans">

      {/* Top White Bar */}
      <div className="w-full bg-white border-b-2 border-gray-100 shadow-sm relative z-20">
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-4 sm:px-8 py-3">

          {/* Right side: Catalog 2026 & Cow */}
          <div className="flex items-center relative min-w-[250px] shrink-0 gap-3">
            {/* Cow Mascot */}
            <div className="w-[5rem] h-[5rem] flex items-center justify-center relative z-40 bg-white rounded-full shadow-sm shrink-0">
              {/* Image positioned to stay in the circle at the top, but overlap at the bottom, centering it properly */}
              <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[130%] h-[150%] z-50 overflow-hidden">
                <img src="/group3.png" alt="Cow Mascot" className="w-full h-auto object-contain object-top drop-shadow-md" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              </div>
            </div>
            {/* Catalog Text */}
            <div className="text-right flex flex-col justify-center">
              <p className="text-[1.1rem] font-black text-[#8c1446] leading-none mb-0 tracking-tight">קטלוג מוצרים</p>
              <p className="text-[4.5rem] font-black tracking-tighter leading-none mt-[-4px] text-[#8c1446]">2026</p>
            </div>
          </div>

          {/* Center: Filter & Search */}
          <div className="flex-1 max-w-[700px] flex items-center justify-center gap-5 px-4 mx-4">
            <button className="flex h-[3.4rem] items-center justify-between gap-5 rounded-full border-[1.5px] border-[#cc1663] bg-white px-5 text-[#cc1663] hover:bg-pink-50 transition shadow-sm min-w-[130px] shrink-0">
              <span className="font-bold text-[1.1rem]">סנן לפי</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 stroke-[3px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div className="relative w-full max-w-[450px]">
              <input
                type="text"
                placeholder="חפש מוצר"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-[3.4rem] w-full rounded-full border-[1.5px] border-[#cc1663] bg-white pl-12 pr-6 text-right text-[1.1rem] font-bold text-black outline-none placeholder:text-black shadow-sm"
              />
              <div className="absolute inset-y-0 left-4 flex items-center text-black pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 stroke-[3px]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Left side: Logo */}
          <div className="bg-[#cc1663] text-white rounded-xl px-4 py-2.5 flex items-center justify-end gap-3 min-w-[260px] shadow-sm shrink-0">
            {/* SVG Lollipop */}
            <div className="flex items-center justify-center">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 28V38" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="20" cy="18" r="12" stroke="white" strokeWidth="2.5" />
                <path d="M20 18C20 12 14 12 14 18C14 24 26 24 26 18C26 12 20 12 20 18Z" stroke="white" strokeWidth="2" />
              </svg>
            </div>
            {/* Logo Text */}
            <div className="text-right flex flex-col justify-center border-r border-white/40 pr-3">
              <h1 className="text-[1.4rem] font-black leading-none tracking-tight">יבואני הממתקים</h1>
              <p className="text-[0.5rem] tracking-widest uppercase mt-1 opacity-90">www.candyimporter.co.il</p>
            </div>
          </div>

        </div>
      </div>

      {/* Categories Bar */}
      <div className="w-full bg-gradient-to-l from-[#cc1663] via-[#f09f4b] to-[#f3cd67] py-4 relative z-10">
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-2 px-4 sm:px-8 h-full">
          {categories.map((category) => (
            <button
              key={category}
              className="flex-1 flex flex-col items-center justify-between rounded-xl bg-white px-1 py-2 hover:bg-slate-50 transition shadow-sm h-[4.2rem]"
            >
              <span className="text-[0.9rem] font-black text-black leading-tight text-center mt-0.5">{category}</span>
              <span className="inline-flex h-[20px] min-w-[32px] items-center justify-center rounded-full bg-[#cc1663] text-[0.75rem] font-bold text-white shadow-sm mb-0.5">10</span>
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
