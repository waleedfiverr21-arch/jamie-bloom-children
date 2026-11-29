"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Spark } from "./doodles";
const nav = [
  ["The books", "/books/"],
  ["Meet Jamie", "/about/"],
  ["The playroom", "/playroom/"],
  ["For grown-ups", "/grown-ups/"],
];
export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="Jamie Bloom home">
      <span>
        jamie
        <span className="logo-flower">
          <Spark />
        </span>
        <br />
        bloom<span className="logo-dot">.</span>
      </span>
    </Link>
  );
}
export default function Chrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="header">
        <div className="container header-inner">
          <Logo />
          <nav className="desktop-navigation" aria-label="Main navigation">
            {nav.map(([label, href]) => (
              <Link
                href={href}
                key={href}
                aria-current={pathname.startsWith(href) ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
          </nav>
          <Link className="button mini sunshine" href="/newsletter/">
            Happy post
            <PencilIcon />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="kids-nav"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
        {open && (
          <nav
            id="kids-nav"
            className="mobile-navigation"
            aria-label="Mobile navigation"
          >
            {[...nav, ["Happy post", "/newsletter/"]].map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)}>
                {label}
                <Spark />
              </Link>
            ))}
          </nav>
        )}
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <Logo />
            <p>
              Little stories for
              <br />
              big, busy imaginations.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <Link href="/books/">Find a book</Link>
            <Link href="/playroom/">Make something up</Link>
            <Link href="/grown-ups/">Reading activities</Link>
            <Link href="/contact/">Say hello</Link>
          </nav>
          <div className="footer-wave">
            <Spark />
            <span>
              See you on
              <br />
              the next page!
            </span>
          </div>
        </div>
        <div className="container footer-base">
          <span>© {new Date().getFullYear()} Jamie Bloom</span>
          <Link href="/privacy/">Privacy & demo data</Link>
          <span>Made by Chapterform</span>
        </div>
        <p className="container concept-note">
          Jamie Bloom and all six books are fictional. An original children’s
          author website concept by Chapterform.
        </p>
      </footer>
    </>
  );
}
function PencilIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="m5 16 12-12 3 3L8 19l-5 2 2-5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
