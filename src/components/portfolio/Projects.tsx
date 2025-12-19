import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { projects } from "@/data/portfolioData";
import { Github } from "lucide-react";
import { Lens } from "@/components/ui/lens";
import { Rays, Beams } from "@/components/ui/lens-card-effects";

const ProjectCard = ({ project }: { project: typeof projects[0] }) => {
  const [hovering, setHovering] = useState(false);

  return (
    <div className="w-full relative rounded-3xl overflow-hidden bg-background border border-border p-8 min-h-[400px] flex flex-col shadow-sm">
      <Rays />
      <Beams />
      <div className="relative z-10 flex-grow flex flex-col">
        <Lens hovering={hovering} setHovering={setHovering}>
          <div className="relative rounded-2xl overflow-hidden mb-6 aspect-video w-full">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-secondary/50 flex items-center justify-center text-muted-foreground">
                No Image
              </div>
            )}
          </div>
        </Lens>

        <motion.div
          animate={{
            filter: hovering ? "blur(2px)" : "blur(0px)",
          }}
          className="relative z-20 mt-auto"
        >
          <h2 className="text-foreground text-2xl text-left font-bold">
            {project.title}
          </h2>
          <p className="text-muted-foreground text-left mt-4 mb-6 line-clamp-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs rounded-full bg-secondary text-foreground border border-border"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={project.githubUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium z-30 relative"
          >
            <Github size={16} />
            View Code
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-serif mb-2 text-center">
            Featured <span className="text-primary italic">Works</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mx-auto rounded-full mb-12" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto w-full">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};
