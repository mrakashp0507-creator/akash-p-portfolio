import Section from '../components/Section';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/config';

export default function Projects() {
  return (
    <Section
      className="alt"
      kicker="Projects"
      title="Things I have been building."
      subtitle="Prototypes and concepts. Each card opens a detailed view."
    >
      <div className="projects-grid">
        {projects.map((p) => <ProjectCard key={p.id} project={p} />)}
      </div>
    </Section>
  );
}