import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Lim Shau Hong | Portfolio",
  description: "Software Engineer portfolio of Lim Shau Hong",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" darkmode="false">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased selection:bg-black/10 selection:text-black dark:selection:bg-white/20 dark:selection:text-white transition-colors duration-700`}
      >
        <div className="flex flex-col min-h-screen relative overflow-hidden bg-white dark:bg-black text-black dark:text-white">
          {/* Layered Mesh Gradients */}
          <div className="absolute inset-0 pointer-events-none transition-opacity duration-1000">
            {/* Light Mode Gradients */}
            <div className="absolute inset-0 opacity-40 dark:opacity-0 transition-opacity duration-1000">
              <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-blue-100 to-indigo-100 blur-[120px]" />
              <div className="absolute top-[10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-bl from-purple-100 to-pink-100 blur-[120px]" />
              <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-gradient-to-tr from-cyan-100 to-blue-100 blur-[120px]" />
            </div>
            {/* Dark Mode Gradients */}
            <div className="absolute inset-0 opacity-0 dark:opacity-20 transition-opacity duration-1000">
              <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-blue-900 to-indigo-900 blur-[120px]" />
              <div className="absolute top-[10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-bl from-purple-900 to-pink-900 blur-[120px]" />
              <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-gradient-to-tr from-cyan-900 to-blue-900 blur-[120px]" />
            </div>
          </div>

          {/* Grainy Texture Layer */}
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          ></div>

          <main className="relative flex-grow flex flex-col items-center p-6 md:p-12 lg:p-24 pb-40">
            <div className="w-full max-w-5xl z-10 animate-fade-in">
              {children}
            </div>
          </main>

          <NavBar />
        </div>
      </body>
    </html>
  );
}
