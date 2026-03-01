import GlassCard from "@/components/GlassCard";
import { FaLinkedin, FaGithub } from "react-icons/fa";

const about = {
  name: "John Doe",
  title: "Software Engineer",
  description:
    "I'm a software engineer passionate about web development and machine learning.",
  social: {
    linkedin: "https://linkedin.com/",
    github: "https://github.com/",
  },
};

export default function Home() {
  return (
    <GlassCard className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <h2 className="text-zinc-400 dark:text-zinc-400 font-medium tracking-wide uppercase text-xs">
          Introduction
        </h2>

        <h1 className="text-7xl md:text-9xl font-bold tracking-[-0.04em] leading-[0.9] text-black dark:text-white">
          {about.name}
        </h1>

        <h2 className="text-3xl md:text-4xl font-light text-zinc-500 dark:text-zinc-300 tracking-tight">
          {about.title}
        </h2>
      </div>

      <p className="text-xl md:text-xl leading-relaxed text-zinc-600 dark:text-zinc-200 max-w-2xl font-light">
        {about.description}
      </p>

      <div className="flex gap-6 mt-4">
        <a
          href={about.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-400 hover:text-black dark:hover:text-white transition-colors duration-300"
        >
          <FaLinkedin size={28} />
        </a>

        <a
          href={about.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-zinc-400 hover:text-black dark:hover:text-white transition-colors duration-300"
        >
          <FaGithub size={28} />
        </a>
      </div>
    </GlassCard>
  );
}
