
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
 
  
} from "lucide-react";
import "./Footer.css";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="footer">

      {/* Main Footer */}
      <div className="footer-main">
        <div className="footer-container">

          {/* Company Information */}
          <div className="footer-column footer-about">
            <Link href="/" className="footer-logo">
              <Image
                src="/logo.png"
                alt="Scalda Adhesives Pvt. Ltd. Logo"
                width={200}
                height={75}
              />
            </Link>

            <p>
              Scalda Adhesives Pvt. Ltd. provides hot melt adhesive
              solutions designed for industrial applications. We focus
              on product quality, innovation and reliable adhesive
              solutions for diverse industries.
            </p>

            <div className="footer-social">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                f
              </a>

              
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                 ◎
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h3>Quick Links</h3>
            <span className="footer-line"></span>

            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/industries">Industries</Link></li>
              <li><Link href="/research-development">Research & Development</Link></li>
              <li><Link href="/quality-testing">Quality & Testing</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div className="footer-column">
            <h3>Our Products</h3>
            <span className="footer-line"></span>

            <ul>
              <li><Link href="/products">All Products</Link></li>
              <li><Link href="/products/hmpsa">HMPSA</Link></li>
              <li><Link href="/products/hma">Hot Melt Adhesives</Link></li>
            </ul>
          </div>

          {/* Industries */}
          <div className="footer-column">
            <h3>Industries</h3>
            <span className="footer-line"></span>

            <ul>
              <li><Link href="/industries">Hygiene</Link></li>
              <li><Link href="/industries">Packaging</Link></li>
              <li><Link href="/industries">Tapes</Link></li>
              <li><Link href="/industries">Labels</Link></li>
              <li><Link href="/industries">Automobile</Link></li>
              <li><Link href="/industries">Construction</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="footer-column footer-contact">
            <h3>Contact Us</h3>
            <span className="footer-line"></span>

            <div className="footer-contact-item">
              <MapPin size={20} />
              <p>
                Nashik, Maharashtra, India
              </p>
            </div>

            <div className="footer-contact-item">
              <Phone size={20} />
              <a href="tel:+910000000000">
                +91 XXXXX XXXXX
              </a>
            </div>

            <div className="footer-contact-item">
              <Mail size={20} />
              <a href="mailto:info@scaldaadhesives.com">
                info@scaldaadhesives.com
              </a>
            </div>

            <Link href="/contact" className="footer-enquiry-btn">
              Send Enquiry <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">

          <p>
            © {currentYear} Scalda Adhesives Pvt. Ltd.
            All Rights Reserved.
          </p>

          <div className="footer-bottom-links">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms & Conditions</Link>
          </div>

          <p className="footer-credit">
            Designed & Developed with <span>Nivvish infotech</span>
          </p>

        </div>
      </div>

    </footer>
  );
}
