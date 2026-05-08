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

      <section className="space-y-10">
        <div className="rounded-[2.5rem] bg-white/90 p-8 shadow-[0_30px_80px_rgba(236,72,153,0.12)] backdrop-blur-xl sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <span className="inline-flex rounded-full bg-pink-50 px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-pink-700">
                קטלוג מתוק 2026
              </span>
              <h1 className="text-4xl font-bold tracking-tight text-pink-700 sm:text-5xl">
                SWEET&SOUR מוצרים הכי לוהטים מרוטו
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                חנות קטלוג עוצבה כמו בפיגמה עם כרטיסי מוצר לבנים, טקסט בולט ורקע גרדיאנט רך.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button>התחל לקנות</Button>
                <Button variant="secondary">לפי קטגוריה</Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[2rem] bg-pink-50 p-6 shadow-lg shadow-pink-100">
                <p className="text-sm uppercase tracking-[0.3em] text-pink-700">הכי נמכר</p>
                <h2 className="mt-4 text-2xl font-bold text-pink-700">Retro Brick Puzzle</h2>
                <p className="mt-3 text-slate-600">משחק בנייה עם צבעים נעימים וטקסטורות מגניבות.</p>
              </div>
              <div className="rounded-[2rem] bg-yellow-50 p-6 shadow-lg shadow-amber-100">
                <p className="text-sm uppercase tracking-[0.3em] text-pink-700">מהדורה מוגבלת</p>
                <h2 className="mt-4 text-2xl font-bold text-pink-700">Bubble Burst Wand</h2>
                <p className="mt-3 text-slate-600">משחה לטקס בועות ענק בסגנון חגיגי ומבריק.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-pink-700">מוצרים נבחרים</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900">מבחר ממתקים ומשחקים בעיצוב עדכני</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary">בייבי</Button>
              <Button variant="secondary">ילדים</Button>
              <Button variant="secondary">שוקולד</Button>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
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
