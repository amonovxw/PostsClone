import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function News() {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch({ type: "WORK/FETCH/POSTS" });
  }, [dispatch]);

  if (loading) return <p className="text-pink-500 text-center mt-10 text-xl">Loading...</p>;
  if (error) return <p className="text-red-500 text-center mt-10 text-xl">Error: {error}</p>;

  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col items-center p-8">
      <h1 className="text-4xl font-bold mb-10">Latest News</h1>
      {posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 w-full max-w-5xl">
          {posts.slice(0, 6).map((post) => (
            <div
              key={post.id}
              className="bg-[#1e1e1e] rounded-3xl p-8 shadow-xl hover:scale-[1.03] hover:bg-pink-500/10 transition-transform duration-300 border border-pink-500/20"
            >
              <h2 className="text-2xl font-semibold mb-4">{post.title}</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                {post.body || post.content || "Yangilik matni mavjud emas."}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400 text-lg">Yangiliklar mavjud emas.</p>
      )}
    </div>
  );
}
