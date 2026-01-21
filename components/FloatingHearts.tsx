"use client";

import { useEffect, useState } from "react";

type Balloon = { id: number; left: number; size: number; color: string; speed: number };
type Heart = { id: number; left: number; size: number; speed: number };

const colors = ["#FF6B6B", "#FFB6B9", "#FFC3A0", "#FF9CEE", "#FF6FCF"];

export default function FloatingHeartsAndBalloons() {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [hearts, setHearts] = useState<Heart[]>([]);

  // Generate balloons randomly
  useEffect(() => {
    const interval = setInterval(() => {
      setBalloons(prev => [
        ...prev.filter(b => b.left <= 100), // keep some
        {
          id: Date.now(),
          left: Math.random() * 90, // % horizontal
          size: Math.random() * 40 + 30, // px
          color: colors[Math.floor(Math.random() * colors.length)],
          speed: Math.random() * 20 + 20, // seconds to float
        },
      ]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Generate hearts randomly
  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev.filter(h => h.left <= 100),
        {
          id: Date.now(),
          left: Math.random() * 90,
          size: Math.random() * 24 + 16,
          speed: Math.random() * 3 + 2,
        },
      ]);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pointer-events-none fixed top-0 left-0 w-full h-full z-10 overflow-hidden">
      {/* Balloons */}
      {balloons.map(b => (
        <div
          key={b.id}
          className="absolute rounded-full"
          style={{
            left: `${b.left}%`,
            width: `${b.size}px`,
            height: `${b.size * 1.2}px`,
            backgroundColor: b.color,
            animation: `balloonFloat ${b.speed}s linear forwards`,
          }}
        />
      ))}

      {/* Hearts */}
      {hearts.map(h => (
        <div
          key={h.id}
          className="absolute text-red-400"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            animation: `heartFloat ${h.speed}s ease-in forwards`,
          }}
        >
          ❤️
        </div>
      ))}

      <style jsx>{`
        @keyframes balloonFloat {
          0% { transform: translateY(100vh); opacity: 0.8; }
          100% { transform: translateY(-20vh); opacity: 0; }
        }

        @keyframes heartFloat {
          0% { transform: translateY(100vh) scale(1); opacity: 1; }
          100% { transform: translateY(-20vh) scale(1.3); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
