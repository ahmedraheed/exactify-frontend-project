import type { GetStaticProps, NextPage } from 'next';
import Head from 'next/head';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import products, { Product } from '../data/products';
import { useState, useMemo } from 'react';

type HomeProps = {
  products: Product[];
};

const Home: NextPage<HomeProps> = ({ products }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    const lowerQuery = searchQuery.toLowerCase();
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(lowerQuery) ||
        (product.subtitle && product.subtitle.toLowerCase().includes(lowerQuery)) ||
        product.brand.toLowerCase().includes(lowerQuery) ||
        product.sku.includes(lowerQuery)
    );
  }, [searchQuery, products]);

  return (
    <Layout searchQuery={searchQuery} setSearchQuery={setSearchQuery}>
      <Head>
        <title>קטלוג מוצרים 2026</title>
      </Head>

      <section className="mt-2 pb-10">
        <div className="mx-auto grid w-full gap-6 pb-8 text-right grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onOpenModal={setSelectedProduct} />
          ))}
        </div>
      </section>

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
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
