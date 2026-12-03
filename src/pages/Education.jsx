import Section from '../components/Section';
import { education } from '../data/config';

export default function Education() {
  return (
    <Section
      className="alt"
      kicker="Education"
      title="Academic background."
      subtitle="Where I am building my foundation in software engineering."
    >
      <div className="timeline">
        {education.map((e, i) => (
          <div className="timeline-item" key={i}>
            <h3>{e.school}</h3>
            <div className="meta">{e.degree}</div>
            <div className="meta">{e.period}</div>
            {e.score && <div className="score">Score: {e.score}</div>}
          </div>
        ))}
      </div>
    </Section>
  );
}