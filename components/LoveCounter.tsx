"use client";

import { useEffect, useState } from "react";

export default function LoveCounter() {
  const startDate = new Date("2023-01-01").getTime();
  const [time, setTime] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setTime(Date.now() - startDate);
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const days = Math.floor(time / (1000 * 60 * 60 * 24));

  return (
    <p className="mt-4 text-gray-600">
      Loving you for <span className="text-rose-500">{days}</span> days 💞
    </p>
  );
}
