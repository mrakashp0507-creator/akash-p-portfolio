import { useState } from 'react';
import Section from '../components/Section';
import CertificateCard from '../components/CertificateCard';
import CertificatePreview from '../components/CertificatePreview';
import { certifications } from '../data/config';

export default function Certifications() {
  const [preview, setPreview] = useState(null);

  const groups = [
    { key: 'role', title: 'Role-based', items: certifications.roleBased },
    { key: 'skill', title: 'Skill-based', items: certifications.skillBased },
    { key: 'sql', title: 'SQL', items: certifications.sql },
    { key: 'intern', title: 'Internship', items: certifications.internship },
  ];

  return (
    <Section
      kicker="Certifications"
      title="Certifications & internship."
      subtitle="Verified certificates from HackerRank and my internship certificate."
    >
      {groups.map((g) => (
        <div className="cert-group" key={g.key}>
          <h3>{g.title}</h3>
          <div className="cert-grid">
            {g.items.map((c, i) => (
              <CertificateCard
                key={`${g.key}-${i}`}
                cert={c}
                onPreview={setPreview}
              />
            ))}
          </div>
        </div>
      ))}

      {preview && <CertificatePreview cert={preview} onClose={() => setPreview(null)} />}
    </Section>
  );
}