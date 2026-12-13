import Image from "next/image";
import memoji from "../../public/hero_image.png";

const links: { label: string; href: string; logo?: "x" }[] = [
  { label: "GitHub", href: "https://www.github.com/JesseOlisa" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jesse-ogbonna-6a591a107/" },
  { label: "X", href: "https://x.com/JesseOGBO", logo: "x" },
  { label: "Instagram", href: "https://www.instagram.com/ogbonnajesse" },
];

const Footer = () => (
  <footer id="contact" className="contact" aria-labelledby="contact-title">
    <div className="memoji-peek" aria-hidden="true">
      <Image src={memoji} alt="" sizes="(min-width: 960px) 340px, 170px" className="memoji" />
    </div>
    <div className="wrap">
      <h2 id="contact-title" className="contact-title">
        Have something that needs building? Write to me at{" "}
        <a href="mailto:jessesamuel84@gmail.com">jessesamuel84@gmail.com</a>
      </h2>
      <p className="contact-note">Tell me what you’re making and when it needs to ship.</p>
      <ul className="contact-links">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.logo === "x" ? (
                <>
                  <svg className="x-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span className="visually-hidden">X, formerly Twitter</span>
                </>
              ) : (
                link.label
              )}
            </a>
          </li>
        ))}
      </ul>
      <p className="colophon">© {new Date().getFullYear()} Jesse Ogbonna.</p>
    </div>
  </footer>
);

export default Footer;
