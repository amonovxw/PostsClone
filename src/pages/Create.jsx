import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Create() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [displayAuthorEmail, setDisplayAuthorEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const userEmail = localStorage.getItem("email");
    if (userEmail) {
      setDisplayAuthorEmail(userEmail);
    }
  }, []);

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) {
      alert("Please fill in all fields.");
      return;
    }

    const newsData = {
      title,
      content,
    };

    try {
      setLoading(true);
      await axios.post("http://localhost:8080/api/news/create", newsData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      alert("✅ News added successfully!");
      navigate("/profile");
    } catch (error) {
      console.error("Error creating news:", error);
      if (error.response && error.response.status === 403) {
        alert("❌ You don't have permission to create news.");
      } else {
        alert("❌ Failed to add news. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121212] text-gray-200 p-4">
      <div className="max-w-md w-full bg-[#1e1e1e] rounded-2xl shadow-lg p-6 space-y-5">
        <h1 className="text-center text-2xl font-bold text-pink-400">
          📰 Add News
        </h1>

        <input
          type="text"
          placeholder="Title..."
          className="p-3 rounded bg-[#2a2a2a] text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 w-full"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
        />

        <textarea
          placeholder="Content..."
          className="p-3 rounded bg-[#2a2a2a] text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 resize-none h-32 w-full"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={loading}
        ></textarea>

        <input
          type="text"
          placeholder="Author..."
          className="p-3 rounded bg-gray-700 text-gray-400 cursor-not-allowed w-full"
          value={displayAuthorEmail || "Loading author..."}
          readOnly
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className={`w-full py-3 rounded text-white font-semibold transition ${
            loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-pink-600 to-pink-400 hover:from-pink-500 hover:to-pink-300 shadow-md"
          }`}
        >
          {loading ? "Adding..." : "Add News"}
        </button>

        <button
          onClick={() => navigate(-1)}
          disabled={loading}
          className="w-full py-2 rounded text-gray-300 border border-gray-500 hover:bg-gray-700 transition"
        >
          Back
        </button>
      </div>
    </div>
  );
}