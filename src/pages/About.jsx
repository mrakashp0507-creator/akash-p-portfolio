import Section from '../components/Section';
import ProfileImage from '../components/ProfileImage';
import SocialLinks from '../components/SocialLinks';
import { profile, interests, strengths } from '../data/config';

export default function About() {
  return (
    <Section
      kicker="About"
      title="Designing with intent, building with care."
      subtitle="A short introduction to how I think about software and design."
    >
      <div className="about-grid">
        <div>
          <p className="about-bio">{profile.profileText}</p>
          <p className="about-bio">
            I am currently in my third year of B.Tech Information Technology at Prathyusha
            Engineering College. I am interested in the intersection of software development
            and UX design — where careful user research meets practical engineering.
          </p>

          <h4 style={{ color: 'var(--cyan)', marginTop: 24, marginBottom: 8 }}>Strengths</h4>
          <div className="tag-grid">
            {strengths.map((s) => <span key={s} className="tag">{s}</span>)}
          </div>

          <h4 style={{ color: 'var(--cyan)', marginTop: 28, marginBottom: 8 }}>Areas of interest</h4>
          <div className="interest-grid">
            {interests.map((i) => (
              <div key={i.title} className="glass-card">
                <h4>{i.title}</h4>
                <p>{i.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 24 }}><SocialLinks /></div>
        </div>

        <ProfileImage />
      </div>
    </Section>
  );
}