import React from 'react';

export default function Dashboard() {
  const cards = [
    {
      title: "Biz haqimizda",
      description: "Biz yoshlarni zamonaviy texnologiyalar bilan tanishtirib, ularni IT sohasida rivojlantirishga yordam beramiz.",
    },
    {
      title: "Bizning Missiyamiz",
      description: "Yoshlarni sifatli ta'lim bilan ta'minlash va amaliy loyihalar bilan ularni real ish bozoriga tayyorlash.",
    },
    {
      title: "Nima uchun biz?",
      description: "Samarali metodika, amaliy mashg'ulotlar, doimiy qo'llab-quvvatlash va zamonaviy o'qituvchilar jamoasi.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center p-6">
      <h1 className="text-white text-3xl font-bold mb-8 text-center">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="relative bg-[#1e1e1e] text-white rounded-2xl p-6 shadow-md overflow-hidden
                       hover:scale-105 transition-transform duration-300 border border-pink-500/30"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent rounded-2xl pointer-events-none" />
            <h2 className="text-xl font-semibold mb-2">{card.title}</h2>
            <p className="text-gray-400">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
