"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <main className="w-full h-screen bg-gradient-to-b from-pink-50 to-rose-100 flex flex-col items-center justify-center text-center p-4 overflow-hidden">
      <h1 className="text-5xl md:text-6xl font-cursive text-pink-600 mb-4 drop-shadow-lg">
        Happy Birthday 💖 Rabia 🎂
      </h1>
      <p className="text-xl md:text-2xl text-rose-500 mb-12">
        Today is special because YOU were born ✨
      </p>

      <div className="flex flex-col md:flex-row gap-6">
        <button
          onClick={() => router.push("/smile")}
          className="relative inline-flex items-center px-8 py-3 bg-pink-400 text-white text-lg font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out"
        >
          See Your Smile 😍
          <span className="absolute -top-2 -right-2 text-red-500 text-xl animate-heart">❤️</span>
        </button>
    <hr />
        <button
          onClick={() => router.push("/letter")}
          className="relative inline-flex items-center px-8 py-3 bg-rose-300 text-white text-lg font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out"
        >
          Read My Words 💌
          <span className="absolute -top-2 -right-2 text-red-500 text-xl animate-heart">❤️</span>
        </button>
      </div>
      <hr />       {/* Back to Root / Home */}
      <button
        onClick={() => router.push("/")} // <-- Go to root page
        className="px-6 py-2 bg-white text-pink-600 font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
      >
        ← Back 
      </button>
    </main>
  );
}
