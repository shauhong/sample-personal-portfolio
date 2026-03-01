import GlassCard from "@/components/GlassCard";

const skills = {
  "Programming Language": [
    { name: "Python" },
    { name: "JavaScript" },
    { name: "TypeScript" },
    { name: "Java" },
    { name: "C++" },
  ],
  "Web Development": [
    { name: "NextJS" },
    { name: "React" },
    { name: "Django" },
    { name: "Angular" },
    { name: "Flask" },
    { name: "Spring Boot" },
    { name: "Bootstrap" },
    { name: "Tailwind CSS" },
  ],
  "Machine Learning": [
    { name: "PyTorch" },
    { name: "TensorFlow" },
    { name: "scikit-learn" },
  ],
  Technology: [
    { name: "Git" },
    { name: "Docker" },
    { name: "Kubernetes" },
    { name: "SQL Server" },
    { name: "PostgreSQL" },
    { name: "MongoDB" },
  ],
};

export default function Skills() {
  return (
    <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-800 dark:text-white">
        Skills
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {Object.entries(skills).map(([category, skillList], index) => (
          <SkillCategory
            key={index}
            category={category}
            skillList={skillList}
          />
        ))}
      </div>
    </div>
  );
}

function SkillCategory({ category, skillList }) {
  return (
    <GlassCard className="flex flex-col gap-6 p-8 group hover:scale-[1.02] transition-transform duration-500">
      <h3 className="text-xl font-medium text-zinc-500 tracking-tight dark:text-zinc-300">
        {category}
      </h3>
      <div className="flex flex-wrap gap-2">
        {skillList.map((skill, index) => (
          <span
            key={index}
            className="px-4 py-2 rounded-full glass text-zinc-700 dark:text-zinc-100 font-medium group-hover:bg-white/20 dark:group-hover:bg-black/40 transition-colors"
          >
            {skill.name}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}
