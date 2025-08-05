import React, { useState } from 'react';
import { FaBell, FaLanguage, FaLock, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState('Uzbek');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-8">⚙️ Settings</h1>

      <div className="w-full max-w-3xl space-y-6">
        {/* Profile Block */}
        <div className="bg-[#1e1e1e] rounded-2xl p-6 flex items-center space-x-4 shadow hover:scale-[1.01] transition duration-300">
          <FaUserCircle className="text-pink-500 text-5xl" />
          <div>
            <p className="text-xl font-semibold">Firdavs Amonov</p>
            <p className="text-gray-400 text-sm">webfirdavs@gmail.com</p>
          </div>
        </div>

        {/* Notifications Block */}
        <div className="bg-[#1e1e1e] rounded-2xl p-6 flex justify-between items-center shadow hover:scale-[1.01] transition duration-300">
          <div className="flex items-center space-x-3">
            <FaBell className="text-pink-500 text-2xl" />
            <span className="text-lg font-semibold">Bildirishnomalar</span>
          </div>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`px-5 py-1 rounded-full text-sm font-semibold transition duration-300 ${
              notifications ? 'bg-pink-600 hover:bg-pink-700' : 'bg-gray-600 hover:bg-gray-700'
            }`}
          >
            {notifications ? 'On' : 'Off'}
          </button>
        </div>

        {/* Language Block */}
        <div className="bg-[#1e1e1e] rounded-2xl p-6 flex justify-between items-center shadow hover:scale-[1.01] transition duration-300">
          <div className="flex items-center space-x-3">
            <FaLanguage className="text-pink-500 text-2xl" />
            <span className="text-lg font-semibold">Tilni tanlang</span>
          </div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-[#121212] border border-pink-500 rounded px-4 py-1 text-white focus:outline-none focus:ring-1 focus:ring-pink-500"
          >
            <option>Uzbek</option>
            <option>English</option>
            <option>Russian</option>
          </select>
        </div>

        {/* Change Password Block */}
        <div className="bg-[#1e1e1e] rounded-2xl p-6 shadow hover:scale-[1.01] transition duration-300">
          <div className="flex items-center space-x-3 mb-4">
            <FaLock className="text-pink-500 text-2xl" />
            <span className="text-lg font-semibold">Parolni o'zgartirish</span>
          </div>
          <input
            type="password"
            placeholder="Yangi parol kiriting"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#121212] border border-pink-500 rounded px-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-pink-500 placeholder-gray-400"
          />
          <button
            className="mt-4 w-full bg-pink-600 hover:bg-pink-700 transition duration-300 py-2 rounded-xl font-semibold"
          >
            Saqlash
          </button>
        </div>

        {/* Logout Button */}
        <button
          className="w-full bg-pink-600 hover:bg-pink-700 transition duration-300 py-3 rounded-2xl font-semibold flex items-center justify-center space-x-2"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
