"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { auditCta } from "../data/audit-copy";
import HomeSectionLink from "./HomeSectionLink";

const sections = [
  ["Why Maps", "#why-maps"],
  ["How It Works", "#how-it-works"],
  ["FAQ", "#faq"],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="wordmark" href="/" aria-label="Delvor home" onClick={closeMenu}>
          <Image className="brand-logo" src="/delvor-logo-light.png" alt="DELVOR" width={1881} height={414} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {sections.map(([title, href]) => <HomeSectionLink key={href} href={href}>{title}</HomeSectionLink>)}
          <Link href="/contact">Contact</Link>
        </nav>
        <HomeSectionLink className="button button-small button-primary nav-audit-cta" href="#free-audit" onClick={closeMenu}>{auditCta}</HomeSectionLink>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls={open ? "mobile-menu" : undefined} onClick={() => setOpen((value) => !value)}>
          <span className="sr-only">Toggle menu</span><span /><span />
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" id="mobile-menu" aria-label="Mobile navigation">
          {sections.map(([title, href]) => <HomeSectionLink key={href} href={href} onClick={closeMenu}>{title}</HomeSectionLink>)}
          <Link href="/contact" onClick={closeMenu}>Contact</Link>
        </nav>
      )}
    </header>
  );
}
