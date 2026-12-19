import { ArrowUpRight, Instagram } from "lucide-react";

interface SocialButtonProps {
  label: string;
  handle: string;
  url: string;
}

export function SocialButton({ label, handle, url }: SocialButtonProps) {
  return (
    <a
      className="social-btn"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className="social-btn__left">
        <span className="social-btn__icon">
          <Instagram size={18} aria-hidden="true" />
        </span>
        <span>
          <strong>{label}</strong>
          <small>{handle}</small>
        </span>
      </span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}