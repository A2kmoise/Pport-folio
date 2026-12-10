import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-primary/15 relative">
      <div className="container max-w-6xl mx-auto px-6 py-12 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left space-y-1.5">
            <p className="font-serif italic text-primary text-xl">ABAYO Moise</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1 text-xs tracking-[0.18em] uppercase text-foreground/55 font-medium">
              <span>© {new Date().getFullYear()}</span>
              <span className="w-1 h-1 bg-primary/40 rounded-full" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                Kigali, Rwanda
                <svg
                  className="w-4 h-3 inline-block rounded-sm"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  viewBox="0 0 640 480"
                  aria-label="Rwanda"
                >
                  <path fill="#20603d" d="M0 0h640v480H0z" />
                  <path fill="#fad201" d="M0 0h640v360H0z" />
                  <path fill="#00a1de" d="M0 0h640v240H0z" />
                  <g transform="translate(511 125.4)scale(.66667)">
                    <g id="rw-b">
                      <path
                        id="rw-a"
                        fill="#e5be01"
                        d="M116.1 0 35.7 4.7l76.4 25.4-78.8-16.3L100.6 58l-72-36.2L82 82.1 21.9 28.6l36.2 72-44.3-67.3L30 112 4.7 35.7 0 116.1-1-1z"
                      />
                      <use xlinkHref="#rw-a" width="100%" height="100%" transform="scale(1 -1)" />
                    </g>
                    <use xlinkHref="#rw-b" width="100%" height="100%" transform="scale(-1 1)" />
                    <circle r="34.3" fill="#e5be01" stroke="#00a1de" strokeWidth={3.4} />
                  </g>
                </svg>
              </span>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6 text-xs tracking-[0.2em] uppercase text-foreground/60"
          >
            <Link to="/projects" className="hover:text-primary transition-colors">
              Projects
            </Link>
            <Link to="/certificates" className="hover:text-primary transition-colors">
              Credentials
            </Link>
            <Link to="/pricing" className="hover:text-primary transition-colors">
              Pricing
            </Link>
            <a
              href="https://github.com/A2kmoise"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              GitHub
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
