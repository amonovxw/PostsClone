import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function Posts() {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch({ type: "WORK/FETCH/POSTS" });
  }, [dispatch]);

  if (loading) return <p className="text-pink-500 text-center mt-10">Loading...</p>;
  if (error) return <p className="text-red-500 text-center mt-10">Error: {error}</p>;

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col items-center p-4">
      <h1 className="text-white text-2xl font-bold mb-6">Posts</h1>
      {posts.length > 0 ? (
        <div className="w-full max-w-2xl flex flex-col gap-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-[#1e1e1e] cursor-pointer rounded-xl p-4 shadow hover:scale-105 hover:bg-pink-500/10 transition-transform duration-200"
            >
              <h2 className="text-white text-lg font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-400 mb-2">
                {post.content || post.body}
              </p>
              {post.author && (
                <p className="text-pink-500">Author: {localStorage.getItem("email")}</p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No posts available.</p>
      )}
    </div>
  );
}
