"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { link: "/", name: "About" },
  { link: "/experience", name: "Experience" },
  { link: "/skills", name: "Skills" },
];

export function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
      <div className="glass flex items-center gap-1 p-1.5 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)] border border-white/20 dark:border-white/10">
        {links.map((item) => (
          <Link
            key={item.name}
            href={item.link}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              pathname === item.link
                ? "bg-black/90 text-white dark:bg-white/90 dark:text-black shadow-md scale-105"
                : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-100"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
