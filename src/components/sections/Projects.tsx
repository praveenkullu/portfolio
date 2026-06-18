import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { Section } from "@/components/ui/Section";
import { projects } from "@/content/projects";

export function Projects() {
  return (
    <Section id="projects" heading="Projects" accent="var(--accent-yellow)">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <a key={project.name} href={project.repo} target="_blank" rel="noopener noreferrer">
            <Card className="flex h-full flex-col">
              <h3 className="mb-2 text-lg font-black">{project.name}</h3>
              <p className="mb-4 flex-1 text-sm font-medium leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <Chip key={tech} accent="var(--accent-yellow)">
                    {tech}
                  </Chip>
                ))}
              </div>
            </Card>
          </a>
        ))}
      </div>
    </Section>
  );
}
