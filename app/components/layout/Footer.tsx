import Link from "next/link";
import { CONTACT_HREF, SOCIAL_LINKS } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="site-container">
        <div className="footer-directory">
          <div className="footer-identity">
            <Link href="/" className="footer-name">
              Genrey Cristobal
            </Link>
            <p>
              Fullstack Developer & Software Engineer
              <br />
              Caloocan City, Philippines
            </p>
            <a className="footer-email" href={CONTACT_HREF}>
              Contact me
            </a>
          </div>
          <div>
            <h2>Explore</h2>
            <nav aria-label="Footer navigation">
              <Link href="/#experience">Experience</Link>
              <Link href="/#certificates">Certifications</Link>
              <Link href="/projects">Projects</Link>
              <Link href="/#gallery">Gallery</Link>
              <Link href="/#blog">Blog</Link>
            </nav>
          </div>
          <div>
            <h2>Links</h2>
            <nav aria-label="Social links">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {item.label} ↗
                </a>
              ))}
              <a href="/resume.pdf" download>
                Download résumé ↙
              </a>
            </nav>
          </div>
        </div>
        <div className="footer-legal">
          <p>© {new Date().getFullYear()} Genrey O. Cristobal</p>
          <a href="#page-start">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
