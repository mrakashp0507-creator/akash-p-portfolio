import { Github, Linkedin, Code2 } from 'lucide-react';
import { socials } from '../data/config';

export default function SocialLinks({ iconSize = 20 }) {
  const items = [
    { href: socials.github, icon: Github, label: 'GitHub' },
    { href: socials.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: socials.leetcode, icon: Code2, label: 'LeetCode' },
  ];
  return (
    <div className="hero-socials">
      {items.map(({ href, icon: Icon, label }) => {
        if (!href) {
          return (
            <span
              key={label}
              className="social-icon"
              aria-disabled="true"
              title={`${label} link coming soon`}
            >
              <Icon size={iconSize} />
            </span>
          );
        }
        return (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label={label}
            title={label}
          >
            <Icon size={iconSize} />
          </a>
        );
      })}
    </div>
  );
}