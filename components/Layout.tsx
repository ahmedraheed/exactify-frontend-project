import type { ReactNode } from 'react';
import Header from './Header';

type LayoutProps = {
  children: ReactNode;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
};

export default function Layout({ children, searchQuery, setSearchQuery }: LayoutProps) {
  return (
    <div className="min-h-screen bg-[#f1f1f1] flex flex-col">

      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className="flex-grow bg-gradient-to-b from-[#fcd380] via-[#c6c68b] to-[#9cb288]">
        <main className="mx-auto w-full max-w-[1400px] px-2 sm:px-4 py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
