"use client";
import { useRouter } from "next/navigation";
export default function PromisePage() {
  const router = useRouter();

  return (
    <main className="w-full h-screen bg-pink-100 flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-6xl font-cursive text-pink-600 mb-6">I Love You, Rabia 🌹</h1>
      <p className="text-2xl text-rose-500 mb-12 text-center">
        No matter what happens,
        <br />
        I promise to stand beside you.
        <br />
        Always ❤️
      </p>
      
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
