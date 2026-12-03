import { ExternalLink, Eye, ShieldCheck } from 'lucide-react';

export default function CertificateCard({ cert, onPreview }) {
  const isExternal = !!cert.url;
  return (
    <div className="cert-card">
      <span className="cert-badge">
        <ShieldCheck size={12} /> Verified
      </span>
      <h4>{cert.title}</h4>
      <div className="cert-meta">{cert.level ? `${cert.level} • ` : ''}Issued by {cert.issuer}</div>
      {cert.period && <div className="cert-meta">{cert.period}</div>}
      {cert.note && <div className="cert-meta">{cert.note}</div>}

      <div className="cert-action">
        {isExternal ? (
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            <ExternalLink size={14} /> View certificate
          </a>
        ) : (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => onPreview?.(cert)}
          >
            <Eye size={14} /> Preview certificate
          </button>
        )}
      </div>
    </div>
  );
}