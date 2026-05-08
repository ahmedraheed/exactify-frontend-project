import type { GetStaticProps, NextPage } from 'next';
import Head from 'next/head';
import Button from '@/components/Button';
import Layout from '@/components/Layout';
import ProductCard from '@/components/ProductCard';
import products, { Product } from '@/data/products';

type HomeProps = {
  products: Product[];
};

const Home: NextPage<HomeProps> = ({ products }) => {
  return (
    <Layout>
      <Head>
        <title>Sweet Catalog</title>
        <meta
          name="description"
          content="Responsive product catalog with reusable components built in Next.js and TailwindCSS."
        />
      </Head>

      <section className="space-y-12">
        <div className="overflow-hidden rounded-[2.5rem] border border-slate-800/70 bg-slate-950/95 p-8 shadow-2xl shadow-slate-950/20 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <span className="inline-flex rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
                צילומים מעוצבים 2026
              </span>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Candy & toy collections for every gift shelf.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
                A responsive product catalog experience with a playful layout inspired by Figma designs and modern Tailwind styling.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button>Shop now</Button>
                <Button variant="secondary">View categories</Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-950 to-cyan-700/10 p-6 shadow-xl shadow-cyan-500/5">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Best seller</p>
                <h2 className="mt-4 text-2xl font-semibold text-white">Retro Brick Puzzle</h2>
                <p className="mt-3 text-slate-400">Colorful building blocks with a nostalgic design and playful texture.</p>
              </div>
              <div className="rounded-[2rem] bg-gradient-to-br from-slate-900 via-slate-950 to-pink-700/10 p-6 shadow-xl shadow-pink-500/5">
                <p className="text-sm uppercase tracking-[0.3em] text-rose-300">Limited edition</p>
                <h2 className="mt-4 text-2xl font-semibold text-white">Bubble Burst Wand</h2>
                <p className="mt-3 text-slate-400">Create huge shimmering bubbles in seconds with a bright gift-ready kit.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-400">Featured products</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Shop playful candy kits and collectible toys</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary">Kids</Button>
              <Button variant="secondary">Toys</Button>
              <Button variant="secondary">Snacks</Button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  return {
    props: {
      products,
    },
  };
};

export default Home;
