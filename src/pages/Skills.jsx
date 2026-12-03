import Section from '../components/Section';
import { skills } from '../data/config';

export default function Skills() {
  return (
    <Section
      kicker="Skills"
      title="Tools and disciplines."
      subtitle="Only skills I actively use — no invented proficiency percentages."
    >
      {Object.entries(skills).map(([group, items]) => (
        <div className="skill-group" key={group}>
          <h3>{group}</h3>
          <div className="skill-grid">
            {items.map((s) => <span key={s} className="skill-chip">{s}</span>)}
          </div>
        </div>
      ))}
    </Section>
  );
}