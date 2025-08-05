import React from 'react';

export default function More() {
  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-4">More</h1>
      <p className="text-gray-400 max-w-xl text-center mb-8">
        Bu sahifa barcha foydalanuvchilar uchun bir xil bo'lib, qo'shimcha havolalar, kontakt ma'lumotlari va foydali resurslarni taqdim etadi.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-4xl mb-8">
        <div className="bg-[#1e1e1e] rounded-xl p-4 shadow hover:bg-pink-500/10 transition duration-300">
          <h2 className="text-xl font-semibold mb-2">📞 Kontakt</h2>
          <p className="text-gray-400">Agar yordam kerak bo'lsa, biz bilan bog'lanishingiz mumkin: webfirdavs@gmail.com</p>
        </div>

        <div className="bg-[#1e1e1e] rounded-xl p-4 shadow hover:bg-pink-500/10 transition duration-300">
          <h2 className="text-xl font-semibold mb-2">📚 Resurslar</h2>
          <p className="text-gray-400">IT o'rganish uchun bepul resurslar: freecodecamp.org, w3schools.com, youtube.com</p>
        </div>

        <div className="bg-[#1e1e1e] rounded-xl p-4 shadow hover:bg-pink-500/10 transition duration-300">
          <h2 className="text-xl font-semibold mb-2">💡 Fikr-mulohaza</h2>
          <p className="text-gray-400">Ilovani yaxshilash uchun takliflaringizni yuboring. Biz doimiy ravishda xizmat sifatini oshirish ustida ishlaymiz.</p>
        </div>
      </div>

      <a
        href="https://t.me/amonovvwx"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-2 rounded-full shadow transition duration-300"
      >
        Developer: @firdavs_web
      </a>
    </div>
  );
}
