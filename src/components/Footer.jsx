import SocialLinks from './SocialLinks';
import { profile } from '../data/config';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <h3>{profile.name}</h3>
          <p>{profile.title}</p>
        </div>
        <SocialLinks iconSize={18} />
        <div className="footer-copy">© {year} {profile.name}. All rights reserved.</div>
      </div>
    </footer>
  );
}