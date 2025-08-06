import { GraduationCap, Code, Brain, Target } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="portfolio-section">
      <div className="portfolio-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 portfolio-text-gradient">
            About Me
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm a passionate developer currently pursuing BTech at Gokaraju Rangaraju Institute of Engineering and Technology in Hyderabad, India. 
            My journey lies at the intersection of Mern Stack development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="portfolio-card p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <GraduationCap className="h-6 w-6 text-primary mr-3" />
                <h3 className="text-xl font-semibold">Education</h3>
              </div>
              <p className="text-muted-foreground">
                B.Tech Final Year Student at Gokaraju Rangaraju Institute of Engineering and Technology (GRIET), Hyderabad, </p>
            </div>

            <div className="portfolio-card p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <Code className="h-6 w-6 text-primary mr-3" />
                <h3 className="text-xl font-semibold">Development Focus</h3>
              </div>
              <p className="text-muted-foreground">
                Building scalable Mern stack applications with modern technologies and frameworks
              </p>
            </div>

            <div className="portfolio-card p-6 rounded-lg">
              <div className="flex items-center mb-4">
                <Brain className="h-6 w-6 text-primary mr-3" />
                <h3 className="text-xl font-semibold">AI Innovation</h3>
              </div>
              <p className="text-muted-foreground">
                Exploring Generative AI to create intelligent solutions that enhance user experiences
              </p>
            </div>
          </div>

          <div className="portfolio-card p-8 rounded-lg">
            <div className="flex items-center mb-6">
              <Target className="h-6 w-6 text-primary mr-3" />
              <h3 className="text-2xl font-bold">Future Aspiration</h3>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed">
             As a Mern stack developer passionate about building intuitive web experiences, I aspire to evolve into a product-focused AI engineer, crafting intelligent tools that enhance education, productivity, and automation—bridging the gap between traditional software and AI-driven solutions to make everyday tasks smarter and more impactful.</p>
          </div>
        </div>
      </div>
    </section>
  );
}