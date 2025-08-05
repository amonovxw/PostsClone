import React, { useEffect, useState } from "react";
import axios from "axios";
import Avatar from "../images/avatar.png";

export default function Profile() {
  const [newsList, setNewsList] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const userEmail = localStorage.getItem("email");

  useEffect(() => {
    if (userEmail) {
      const accessToken = localStorage.getItem("accessToken");

      const fetchNews = axios.get(
        `http://localhost:8080/api/news/get/by-user?email=${userEmail}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      const fetchProfile = axios.get(
        `http://localhost:8080/api/student/profile`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );

      Promise.all([fetchNews, fetchProfile])
        .then(([newsRes, profileRes]) => {
          setNewsList(newsRes.data);
          setUserProfile(profileRes.data);
        })
        .catch((err) => {
          console.error("Error fetching data:", err);
          // Consider showing a user-friendly error message here
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [userEmail]);

  const handleDeleteNews = async (newsId, newsAuthorEmail) => {
    if (userEmail !== newsAuthorEmail) {
      alert("You can only delete your own news articles.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this news article?")) {
      return;
    }

    try {
      await axios.delete(`http://localhost:8080/api/news/delete/${newsId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      setNewsList((prevNewsList) =>
        prevNewsList.filter((news) => news.id !== newsId)
      );
      alert("News deleted successfully!");
    } catch (err) {
      console.error("Error deleting news:", err);
      if (err.response && err.response.status === 403) {
        alert("You are not authorized to delete this news article.");
      } else {
        alert("Failed to delete news. Please try again.");
      }
    }
  };

  if (!userEmail) {
    return (
      <div className="text-center text-red-500 mt-10">
        User email not found. Please log in.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="text-center text-gray-400 mt-10">
        Loading your profile and news...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121212] text-gray-200 p-4">
      {/* Top Profile Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start md:justify-center gap-8 py-6">
        <img
          src={Avatar}
          alt="avatar"
          className="w-32 h-32 rounded-full object-cover border-4 border-pink-500 shadow-md"
        />
        <div className="space-y-2 text-center md:text-left">
          <h1 className="text-2xl font-bold">{userEmail}</h1>
          <div className="flex gap-6 justify-center md:justify-start text-gray-400">
            <span>{newsList.length} posts</span>
            <span>{userProfile ? userProfile.followersCount : 0} followers</span>
            <span>{userProfile ? userProfile.followingCount : 0} following</span>
          </div>
          <button
            className="mt-2 py-2 px-6 rounded-lg bg-gradient-to-r from-pink-600 to-pink-400 hover:from-pink-500 hover:to-pink-300 transition text-white font-semibold"
            onClick={() => alert("Edit Profile Coming Soon")}
          >
            Edit Profile
          </button>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 my-6"></div>

      {/* Posts Grid */}
      <div className="max-w-5xl mx-auto">
        {newsList.length === 0 ? (
          <div className="text-center text-gray-400">
            You have not added any news yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {newsList.map((news) => (
              <div
                key={news.id}
                className="bg-[#1e1e1e] p-4 rounded-lg shadow hover:bg-[#2a2a2a] transition flex flex-col justify-between"
              >
                <h2 className="text-lg font-semibold text-pink-400 truncate">
                  {news.title}
                </h2>
                <p className="text-gray-300 text-sm mt-2 line-clamp-3">
                  {news.content}
                </p>
                <p className="text-gray-500 text-xs mt-2">Author: {news.author.email}</p>
                {news.author.email === userEmail && (
                  <button
                    onClick={() => handleDeleteNews(news.id, news.author.email)}
                    className="mt-3 py-1 px-3 rounded-md bg-red-600 hover:bg-red-500 text-white text-sm self-end"
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}