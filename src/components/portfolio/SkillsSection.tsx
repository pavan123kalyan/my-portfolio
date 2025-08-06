import { Code, Server, Database, Cloud, Brain, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Code,
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
    color: "text-blue-500",
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    color: "text-green-500",
  },
  {
    title: "Languages",
    icon: Database,
    skills: ["JavaScript", "Python", "Java", "C"],
    color: "text-purple-500",
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "Postman"],
    color: "text-orange-500",
  },
  {
    title: "Cloud",
    icon: Cloud,
    skills: ["AWS (Basic)", "Vercel", "Netlify","render"],
    color: "text-cyan-500",
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="portfolio-section bg-muted/20">
      <div className="portfolio-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 portfolio-text-gradient">
            Skills & Technologies
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit for building modern web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="portfolio-card p-6 rounded-lg animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <category.icon className={`h-6 w-6 ${category.color} mr-3`} />
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="portfolio-skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}