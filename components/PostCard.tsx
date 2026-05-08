type Post = {
  id: number;
  title: string;
  body: string;
};

export default function PostCard({ post }: { post: Post }) {
  return (
    <article className="rounded-3xl border border-slate-800/80 bg-slate-900/95 p-6 shadow-xl shadow-slate-950/20 transition duration-200 hover:-translate-y-1 hover:border-cyan-500/50">
      <div className="mb-4 inline-flex items-center rounded-full bg-cyan-500/10 px-3 py-1 text-sm font-semibold text-cyan-300">
        Post {post.id}
      </div>
      <h2 className="text-xl font-semibold text-white">{post.title}</h2>
      <p className="mt-3 text-slate-300">{post.body}</p>
    </article>
  );
}
