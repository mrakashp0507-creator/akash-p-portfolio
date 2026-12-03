import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Section from '../components/Section';
import SocialLinks from '../components/SocialLinks';
import { profile, socials } from '../data/config';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!form.email.trim()) e.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'Enter a valid email address.';
    if (!form.message.trim()) e.message = 'Please write a short message.';
    return e;
  };

  const onSubmit = (ev) => {
    ev.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <Section
      className="alt"
      kicker="Contact"
      title="Let's talk."
      subtitle="Open to internships, collaborations and thoughtful conversations."
    >
      <div className="contact-grid">
        <form onSubmit={onSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input
              id="name" type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <div className="error">{errors.name}</div>}
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email" type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <div className="error">{errors.email}</div>}
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message" rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && <div className="error">{errors.message}</div>}
          </div>
          <button type="submit" className="btn btn-primary">
            <Send size={16} /> Send Message
          </button>
          {sent && <div className="form-success">Your mail client has been opened.</div>}
        </form>

        <div>
          <ul className="contact-info">
            <li><Mail size={18} /> <a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><Phone size={18} /> <a href={`tel:${profile.phone}`}>{profile.phone}</a></li>
            <li><MapPin size={18} /> {profile.location}</li>
          </ul>

          <div style={{ marginTop: 20 }}>
            <SocialLinks />
          </div>

          <div style={{ marginTop: 20 }}>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}