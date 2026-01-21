import { Lato } from "next/font/google";
import "./globals.css";
import FloatingHeartsAndBalloons from "../components/FloatingHearts";

const dancing = Lato({ subsets: ["latin"], weight: ["400","700"] });

export const metadata = {
  title: "Happy Birthday Rabia 💖",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dancing.className} bg-pink-50 overflow-x-hidden relative`}>
        {children}

        {/* Add floating hearts and balloons globally */}
        <FloatingHeartsAndBalloons />
      </body>
    </html>
  );
}
