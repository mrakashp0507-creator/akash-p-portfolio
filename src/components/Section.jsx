import { useEffect, useRef, useState } from 'react';

export default function Section({ id, className = '', kicker, title, subtitle, children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <section id={id} className={`section ${className}`} ref={ref}>
      <div className="container">
        {title && (
          <div className={`section-head reveal ${visible ? 'visible' : ''}`}>
            {kicker && <div className="section-kicker">{kicker}</div>}
            <h2>{title}</h2>
            {subtitle && <p>{subtitle}</p>}
          </div>
        )}
        <div className={`reveal ${visible ? 'visible' : ''}`}>{children}</div>
      </div>
    </section>
  );
}