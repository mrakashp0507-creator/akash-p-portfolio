import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.id}`} className="project-card">
      <span className="project-status">{project.status}</span>
      <h3>{project.name}</h3>
      <div className="project-cat">{project.category}</div>
      <p className="project-desc">{project.short}</p>
      <span className="project-cta">View details <ArrowUpRight size={16} /></span>
    </Link>
  );
}