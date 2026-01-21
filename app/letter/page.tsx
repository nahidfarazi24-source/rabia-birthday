"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LetterPage() {
  const [text, setText] = useState("");
  const router = useRouter();

  const message = `Dear Rabia 💌,
From the day you came into my life,
everything became brighter…
You are my smile, my peace, my forever ❤️
Happy Birthday, my love 🎂🌙`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(message.slice(0, index));
      index++;
      if (index > message.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="w-full h-screen bg-rose-50 flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-5xl font-cursive text-pink-600 mb-6">My Words 💌</h1>
      <p className="text-xl text-rose-500 whitespace-pre-wrap">{text}</p>

      <button
        onClick={() => router.push("/promise")}
        className="mt-12 relative inline-flex items-center px-8 py-3 bg-pink-400 text-white text-lg font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out"
      >
        One Last Thing 💖
        <span className="absolute -top-2 -right-2 text-red-500 text-xl animate-heart">❤️</span>
      </button>
      <hr />
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="mt-8 relative inline-flex items-center px-6 py-2 bg-white text-pink-600 font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out"
      >
        ← Back
      </button>
    </main>
  );
}
