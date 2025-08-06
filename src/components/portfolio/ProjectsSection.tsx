import { ExternalLink, Github, Bot, ShoppingCart, MessageSquare, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const projects = [
  {
    title: "Foodie Delivery Website",
    description: "Developed a MERN stack food delivery platform, featuring secure user authentication (JWT) and a backend-authenticated admin panel for restricted access and order management.",
    technologies: ["React","Css","Node.js", "RazorPay", "MongoDB","Express.js"],
    github: "https://github.com/pavan123kalyan/foodie-frontend",
    live: "https://foodie-frontend-4nsn.onrender.com/",
    icon: Bot,
    color: "text-purple-500",
  },
  {
    title: "Adidas-Clone -- E-Commerce Platform",
    description: "Full-stack e-commerce solution with user authentication, product management, shopping cart, and payment integration using modern web technologies.",
    technologies: ["Html","Css","Express.js", "MongoDB", "Node.js"],
    github: "https://github.com/pavan123kalyan/Adidas-Clone",
    live: "https://pavan123kalyan.github.io/Adidas-Clone/",
    icon: ShoppingCart,
    color: "text-green-500",
  },
  {
    title: "FindMyPaw",
    description: "Built a pet rescue platform with Streamlit and FastAPI, using ML for visual pet matching and automating rescue center alerts and adoptions.",
    technologies: ["FastAPI", "Streamlit","TensorFlow","OpenCV"],
    github: "https://github.com/pavan123kalyan/pet-rescue-finder",
    live: "https://pavan123kalyan-pet-rescue-finder-frontendapp-otcu8s.streamlit.app/",
    icon: MessageSquare,
    color: "text-blue-500",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="portfolio-section">
      <div className="portfolio-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 portfolio-text-gradient">
            Featured Projects 
          </h2> 
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A selection of projects showcasing my skills in MERN-stack development and AI integration
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="portfolio-card border-border/50 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-center mb-2">
                  <project.icon className={`h-6 w-6 ${project.color} mr-3`} />
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </div>
                <CardDescription className="text-muted-foreground">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="portfolio-skill-tag text-xs">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="border-border/50 hover:border-primary/50"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    asChild
                    className="portfolio-gradient text-white hover:opacity-90"
                  >
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}