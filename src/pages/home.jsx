import { Link } from 'react-router-dom';
import { ArrowRight, Download } from 'lucide-react';
import Hero3D from "../three/Hero3D";
import ProfileImage from '../components/ProfileImage';
import SocialLinks from '../components/SocialLinks';
import { profile, codeSnippet, certifications } from '../data/config';
import useReducedMotion from '../hooks/useReducedMotion';

export default function Home() {
  const reduced = useReducedMotion();

  const allCerts = [
    ...certifications.roleBased,
    ...certifications.skillBased,
    ...certifications.sql,
    ...certifications.internship,
  ];

  return (
    <section id="home" className="hero">
      {!reduced ? <Hero3D /> : <div className="hero-fallback" />}

      <div className="container">
        <div className="hero-content">
          <div>
            <div className="hero-kicker">Portfolio • 2026</div>
            <h1>
              AKASH <span className="accent">P</span>
            </h1>
            <p className="hero-sub">{profile.title}</p>
            <p className="hero-intro">{profile.profileText}</p>

            <div className="hero-ctas">
              <Link to="/projects" className="btn btn-primary">
                Explore My Projects <ArrowRight size={18} />
              </Link>
              <a href={profile.resume} download className="btn btn-ghost">
                <Download size={18} /> Download Resume
              </a>
            </div>

            <SocialLinks />
          </div>

          <ProfileImage />
        </div>
      </div>

      {/* Floating code panel */}
      <aside className="hero-code" aria-hidden="true">
        <div className="panel-title">
          <span className="dot" /> {codeSnippet.filename}
        </div>
        <div className="panel-code">
          <pre>{codeSnippet.lines.slice(0, 8).join('\n')}</pre>
        </div>
      </aside>

      {/* Floating latest achievements panel */}
      <aside className="hero-achievements" aria-hidden="true">
        <div className="panel-title">
          <span className="dot" /> Latest Achievements
        </div>
        <div className="panel-achievements">
          <ul>
            {allCerts.slice(0, 4).map((c, i) => (
              <li key={i}>
                <span>{c.title}</span>
                <span className="badge">{c.issuer === 'HackerRank' ? 'HR' : 'Intern'}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </section>
  );
}