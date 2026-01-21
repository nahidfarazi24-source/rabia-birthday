"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
export default function SmilePage() {
  const router = useRouter();

  return (
    <main className="w-full h-screen bg-pink-50 flex flex-col items-center justify-center text-center p-4">
      <h1 className="text-5xl font-cursive text-pink-600 mb-6">Your Smile 😍</h1>
      <Image
        src="/rabia.png"
        width={300}
        height={300}
        alt="Rabia Smile"
        className="rounded-xl shadow-lg hover:scale-105 transition-transform"
      />
      <div className="mt-6 space-y-3 text-xl text-rose-500">
        <p>Your smile makes my world brighter 💖</p>
        <p>I fall in love with you every single day 🌸</p>
        <p>You are my favorite person ❤️</p>
      </div>
        {/* Back button */}
      <button
        onClick={() => router.back()}
        className="relative inline-flex items-center px-6 py-2 bg-white text-pink-600 font-semibold rounded-full shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-in-out"
      >
        ← Back
      </button>
    </main>
  );
}
