"use client";

import Link from "next/link";
import { useState } from "react";
import FlexsysMark from "./FlexsysMark";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav>
      <div className={`nav-inner${menuOpen ? " nav-open" : ""}`}>
        <Link href="#" className="logo" onClick={closeMenu}>
          <FlexsysMark variant="nav" />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className="nav-links" id="primary-navigation">
          <li><Link href="#about" onClick={closeMenu}>About</Link></li>
          <li><Link href="#products" onClick={closeMenu}>Products</Link></li>
          <li><Link href="#industries" onClick={closeMenu}>Industries</Link></li>
          <li><Link href="#network" onClick={closeMenu}>Network</Link></li>
          <li><Link href="#contact" onClick={closeMenu}>Contact</Link></li>
        </ul>

        <Link href="#contact" className="nav-cta" onClick={closeMenu}>
          Get a Quote →
        </Link>
      </div>
    </nav>
  );
}
