const experience = [
  {
    company: "Company A",
    title: "Senior Software Engineer",
    duration: "2025 - Present",
    description: [
      "Architected and optimized core infrastructure systems for improved performance and scalability.",
      "Successfully managed large-scale infrastructure transition with zero service interruption.",
      "Improved system efficiency through strategic technical implementations and process optimization.",
    ],
  },
  {
    company: "Company B",
    title: "Software Engineer",
    duration: "2022 - 2025",
    description: [
      "Developed end-to-end software solutions to modernize legacy systems and workflows.",
      "Built reusable software libraries and tools to support team productivity.",
      "Designed and implemented enterprise systems with comprehensive audit and tracking capabilities.",
      "Established automated deployment pipelines to accelerate development and release cycles.",
    ],
  },
  {
    company: "Company C",
    title: "Junior Software Engineer",
    duration: "2021 - 2022",
    description: [
      "Developed and deployed algorithmic solutions that significantly improved system accuracy and efficiency.",
      "Created analytical tools and interfaces for data visualization and insights.",
      "Enhanced system performance through optimization of critical components.",
    ],
  },
];

const education = [
  {
    university: "University A",
    degree: "Master's Degree",
    field: "Computer Science",
    duration: "2023 - 2024",
    thesis:
      "Research on Machine Learning Applications in Multi-Modal Data Analysis",
  },
  {
    university: "University A",
    degree: "Bachelor's Degree",
    field: "Computer Science",
    duration: "2018 - 2022",
  },
];

export default function Experience() {
  return (
    <div className="flex flex-col gap-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      <Section title="Work Experience">
        <div className="flex flex-col gap-8">
          {experience.map((item, index) => (
            <ExperienceItem key={index} {...item} />
          ))}
        </div>
      </Section>

      <div className="h-px bg-zinc-200 dark:bg-zinc-800" />

      <Section title="Education">
        <div className="flex flex-col gap-8">
          {education.map((item, index) => (
            <EducationItem key={index} {...item} />
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-800 dark:text-white">
        {title}
      </h2>
      {children}
    </div>
  );
}

function ExperienceItem({ duration, company, title, description }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="md:col-span-1">
        <span className="text-zinc-500 dark:text-zinc-400 font-medium">
          {duration}
        </span>
      </div>
      <div className="md:col-span-3">
        <h3 className="text-xl font-bold text-zinc-800 dark:text-white mb-1">
          {company}
        </h3>
        <p className="text-lg font-medium text-zinc-600 dark:text-zinc-300 mb-3">
          {title}
        </p>
        <div className="text-zinc-500 dark:text-zinc-300 leading-relaxed max-w-2xl flex flex-col gap-2">
          {description.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

function EducationItem({ duration, university, degree, field, thesis }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="md:col-span-1">
        <span className="text-zinc-500 dark:text-zinc-400 font-medium">
          {duration}
        </span>
      </div>
      <div className="md:col-span-3">
        <h3 className="text-xl font-bold text-zinc-800 dark:text-white mb-1">
          {university}
        </h3>
        <p className="text-lg font-medium text-zinc-600 dark:text-zinc-300 mb-1">
          {degree}
        </p>
        <p className="text-zinc-500 dark:text-zinc-400 mb-2">{field}</p>
        {thesis && (
          <p className="italic text-zinc-400 dark:text-zinc-500">
            Thesis: {thesis}
          </p>
        )}
      </div>
    </div>
  );
}
