import React, { useState } from "react";
import axios from "axios";
import Avatar from "../images/avatar.png";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) {
      alert("❗ Please enter a search term.");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.get(
        `http://localhost:8080/api/student/search?query=${query}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
      setResults(res.data);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async (userId) => {
    try {
      await axios.post(
        "http://localhost:8080/api/student/follow",
        { userId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
      setResults((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, isFollowing: true } : u))
      );
    } catch (err) {
      console.error(err);
      alert("❌ Failed to follow user.");
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-gray-200 p-4 flex flex-col items-center">
      {/* Search Bar */}
      <div className="max-w-md w-full flex gap-2 mb-6">
        <input
          type="text"
          placeholder="🔍 Search users..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          className="flex-1 p-3 rounded-full bg-[#1e1e1e] text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
        <button
          onClick={handleSearch}
          className="px-5 rounded-full bg-gradient-to-r from-pink-600 to-pink-400 hover:from-pink-500 hover:to-pink-300 transition text-white font-semibold"
        >
          Search
        </button>
      </div>

      {loading && (
        <div className="text-gray-400 mt-4 animate-pulse">Searching users...</div>
      )}

      {/* Results */}
      <div className="max-w-lg w-full space-y-4">
        {results.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between bg-[#1e1e1e] p-4 rounded-xl shadow hover:bg-[#2a2a2a] transition border border-pink-500/20"
          >
            <div className="flex items-center gap-4">
              <img
                src={Avatar}
                alt="avatar"
                className="w-14 h-14 rounded-full object-cover border-2 border-pink-500"
              />
              <div>
                <h2 className="font-semibold text-pink-400 text-sm break-all">
                  {user.email}
                </h2>
                <p className="text-xs text-gray-500">{user.id}</p>
              </div>
            </div>
            {user.isFollowing ? (
              <button
                disabled
                className="py-1 px-4 rounded-full bg-gray-700 text-gray-400 cursor-not-allowed text-xs"
              >
                Following
              </button>
            ) : (
              <button
                onClick={() => handleFollow(user.id)}
                className="py-1 px-4 rounded-full bg-pink-600 hover:bg-pink-500 text-white transition text-xs"
              >
                Follow
              </button>
            )}
          </div>
        ))}
      </div>

      {results.length === 0 && !loading && (
        <div className="text-gray-500 mt-10 text-center animate-pulse">
          No users found. Search to find users to follow.
        </div>
      )}
    </div>
  );
}
