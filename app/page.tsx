"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function OpeningCard() {
  const router = useRouter();
  const [time, setTime] = useState("");

  // Update time every second
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");
      const seconds = now.getSeconds().toString().padStart(2, "0");
      setTime(`${hours}:${minutes}:${seconds}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="w-full h-screen bg-gradient-to-b from-pink-100 to-rose-200 flex flex-col items-center justify-center text-center overflow-hidden p-4">
      <h1 className="text-6xl font-cursive text-pink-600 mb-4 drop-shadow-lg">
        Happy Birthday 🎉 Rabia 💖
      </h1>
     

      {/* Real-time clock */}
      <div className="mb-12">
       <span className="text-3xl text-pink-700 font-semibold">{time}</span> 
      </div>
       <p className="text-2xl text-rose-500 mb-12">Tap to open your surprise…</p>
<hr />
      <button
        onClick={() => router.push("/home")}
        className="relative inline-flex items-center px-8 py-3 bg-pink-400 text-white text-lg font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out"
      >
        Open 💌
        <span className="absolute -top-2 -right-2 text-red-500 text-xl animate-heart">❤️</span>
      </button>
    </main>
  );
}
