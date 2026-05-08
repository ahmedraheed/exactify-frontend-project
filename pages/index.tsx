import axios from 'axios';
import type { GetStaticProps, NextPage } from 'next';
import Head from 'next/head';
import Layout from '@/components/Layout';
import PostCard from '@/components/PostCard';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { decrement, increment } from '@/store/counterSlice';

type Post = {
  id: number;
  title: string;
  body: string;
};

type HomeProps = {
  posts: Post[];
};

const Home: NextPage<HomeProps> = ({ posts }) => {
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.counter.value);

  return (
    <Layout>
      <Head>
        <title>Frontend Project</title>
        <meta name="description" content="Responsive Next.js app with TailwindCSS and Redux" />
      </Head>

      <section className="space-y-8">
        <div className="rounded-3xl bg-slate-950/95 p-8 text-white shadow-xl shadow-slate-900/20 sm:p-10">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Responsive React + Next.js Dashboard</h1>
          <p className="mt-4 max-w-2xl text-slate-300">
            This page is pre-rendered using <span className="font-semibold">getStaticProps</span> and shows dynamic data fetched from JSONPlaceholder.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-medium text-slate-950 transition hover:bg-cyan-400"
              onClick={() => dispatch(increment())}
            >
              Increment
            </button>
            <button
              className="rounded-full bg-slate-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-600"
              onClick={() => dispatch(decrement())}
            >
              Decrement
            </button>
            <span className="text-lg font-semibold text-cyan-300">Redux counter: {count}</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const response = await axios.get<Post[]>('https://jsonplaceholder.typicode.com/posts?_limit=6');

  return {
    props: {
      posts: response.data,
    },
    revalidate: 60,
  };
};

export default Home;
