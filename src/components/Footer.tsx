import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="site-footer-band">
      <div className="container">
        <div className="footer-minimal">
          <div className="footer-signature">
            <strong>{PROFILE.name}</strong>
            <span>Open to opportunities.</span>
          </div>
          <a href="#hero" className="footer-top-link">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
