import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function CertificatePreview({ cert, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!cert) return null;
  const isPdf = /\.pdf$/i.test(cert.preview || '');

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>
        <h2 style={{ marginBottom: 6 }}>{cert.title}</h2>
        <div className="cert-meta">{cert.issuer}</div>
        {cert.period && <div className="cert-meta">{cert.period}</div>}

        <div style={{ marginTop: 16 }}>
          {isPdf ? (
            <iframe src={cert.preview} title={cert.title} />
          ) : (
            <img src={cert.preview} alt={cert.title} />
          )}
        </div>
      </div>
    </div>
  );
}