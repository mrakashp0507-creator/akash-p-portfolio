import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import { projects } from '../data/config';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="container" style={{ padding: '120px 0', textAlign: 'center' }}>
        <h2>Project not found</h2>
        <Link to="/projects" className="btn btn-ghost" style={{ marginTop: 20 }}>
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '60px 0 110px' }}>
      <Link to="/projects" className="detail-back">
        <ArrowLeft size={16} /> Back to Projects
      </Link>

      <header className="detail-hero">
        <span className="project-status">{project.status}</span>
        <h1>{project.name}</h1>
        <div className="sub">{project.subtitle}</div>
        <div className="project-cat" style={{ marginTop: 8 }}>{project.category}</div>
      </header>

      <div className="detail-body">
        <article>
          {project.workflow?.length > 0 && (
            <div className="detail-section">
              <h3>Workflow</h3>
              <div className="workflow">
                {project.workflow.map((w) => <span key={w}>{w}</span>)}
              </div>
            </div>
          )}

          {project.overview && (
            <div className="detail-section">
              <h3>Overview</h3>
              <p>{project.overview}</p>
            </div>
          )}

          {project.problem && (
            <div className="detail-section">
              <h3>Problem</h3>
              <p>{project.problem}</p>
            </div>
          )}

          {project.solution && (
            <div className="detail-section">
              <h3>Solution</h3>
              <p>{project.solution}</p>
            </div>
          )}

          {project.features?.length > 0 && (
            <div className="detail-section">
              <h3>Features</h3>
              <ul>{project.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </div>
          )}

          <div className="detail-section">
            <h3>Screenshots</h3>
            {project.screenshots?.length > 0 ? (
              <div style={{ display: 'grid', gap: 12, marginTop: 8 }}>
                {project.screenshots.map((src, i) => (
                  <img key={i} src={src} alt={`${project.name} screenshot ${i + 1}`} style={{ borderRadius: 12 }} />
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--muted)' }}>Screenshots will appear here once added.</p>
            )}
          </div>
        </article>

        <aside className="detail-sidebar">
          <div className="glass-card">
            <h4>Technologies</h4>
            {project.technologies?.length > 0 ? (
              <ul style={{ paddingLeft: 18, color: '#aab4c8', fontSize: '0.9rem', lineHeight: 1.7 }}>
                {project.technologies.map((t) => <li key={t}>{t}</li>)}
              </ul>
            ) : (
              <p style={{ color: 'var(--muted)' }}>To be added.</p>
            )}
          </div>

          <div className="glass-card">
            <h4>Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {project.github ? (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Github size={16} /> GitHub Repo
                </a>
              ) : (
                <span className="btn btn-ghost" aria-disabled="true">
                  <Github size={16} /> Repo coming soon
                </span>
              )}
              {project.demo ? (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <ExternalLink size={16} /> Live Demo
                </a>
              ) : (
                <span className="btn btn-ghost" aria-disabled="true">
                  <ExternalLink size={16} /> Demo coming soon
                </span>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}