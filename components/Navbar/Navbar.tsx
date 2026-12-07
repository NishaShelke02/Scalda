
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect page scrolling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setCompanyOpen(false);
    setProductsOpen(false);
  };

  return (
    <header
      className={`navbar ${
        scrolled ? "navbar-scrolled" : "navbar-transparent"
      }`}
    >
      <div className="navbar-container">

        {/* Company Logo */}
        <Link
          href="/"
          className="brand"
          aria-label="Scalda Adhesives - Home"
          onClick={closeMenu}
        >
          <Image
            src="/Final logo.png"
            alt="Scalda Adhesives Pvt. Ltd. Logo"
            width={200}
            height={75}
            priority
            className="navbar-logo"
          />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

        {/* Main Navigation */}
        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "active" : ""}`}
          aria-label="Main navigation"
        >
          <ul className="nav-list">

            <li>
              <Link href="/" onClick={closeMenu}>
                Home
              </Link>
            </li>

            {/* Company Dropdown */}
            <li className="nav-dropdown">
              <button
                type="button"
                className="dropdown-toggle"
                onClick={() => {
                  setCompanyOpen(!companyOpen);
                  setProductsOpen(false);
                }}
                aria-expanded={companyOpen}
                aria-controls="company-menu"
              >
                Company
                <ChevronDown size={16} />
              </button>

              <ul
                id="company-menu"
                className={`dropdown-menu ${companyOpen ? "show" : ""}`}
              >
                <li>
                  <Link href="/about" onClick={closeMenu}>
                    About Scalda Adhesives
                  </Link>
                </li>

                <li>
                  <Link href="/research" onClick={closeMenu}>
                    Research & Development
                  </Link>
                </li>

                <li>
                  <Link href="/quality" onClick={closeMenu}>
                    Quality & Testing
                  </Link>
                </li>

                <li>
                  <Link href="/infrastructure" onClick={closeMenu}>
                    Manufacturing Infrastructure
                  </Link>
                </li>
              </ul>
            </li>

            {/* Products Dropdown */}
            <li className="nav-dropdown">
              <button
                type="button"
                className="dropdown-toggle"
                onClick={() => {
                  setProductsOpen(!productsOpen);
                  setCompanyOpen(false);
                }}
                aria-expanded={productsOpen}
                aria-controls="products-menu"
              >
                Adhesive Products
                <ChevronDown size={16} />
              </button>

              <ul
                id="products-menu"
                className={`dropdown-menu ${productsOpen ? "show" : ""}`}
              >
                <li>
                  <Link href="/products" onClick={closeMenu}>
                    All Adhesive Products
                  </Link>
                </li>

                <li>
                  <Link href="/products/hmpsa" onClick={closeMenu}>
                    Hot Melt Pressure Sensitive Adhesives
                  </Link>
                </li>

                <li>
                  <Link href="/products/hma" onClick={closeMenu}>
                    Hot Melt Adhesives
                  </Link>
                </li>
              </ul>
            </li>

            <li>
              <Link href="/industries" onClick={closeMenu}>
                Industries
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className="nav-contact-btn"
                onClick={closeMenu}
              >
                Contact Us
              </Link>
            </li>

          </ul>
        </nav>
      </div>
    </header>
  );
}
