
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Mail,
  Globe,
  
  Phone,
  ArrowUpRight,
  Send,
  Building2,
} from "lucide-react";
import "./Contact.css";

export default function Contact() {
  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>

        <div className="contact-container contact-hero-content">
          <span className="contact-tag">LET'S CONNECT</span>
          <h1>
            Get In <span>Touch</span>
          </h1>
          <p>
            Have a requirement or looking for the right adhesive solution?
            Connect with our team. We would be happy to assist you.
          </p>

          <div className="contact-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>
        </div>
      </section>

      {/* CONTACT INTRO */}
      <section className="contact-intro">
        <div className="contact-container">
          <div className="contact-intro-grid">
            <div>
              <span className="contact-label">CONTACT SCALDA</span>
              <h2>
                Let's Build Something
                <span> Strong Together.</span>
              </h2>
            </div>

            <p>
              We welcome you to connect with us, request product samples,
              discuss your adhesive requirements, or explore a technical
              collaboration. Our team is ready to understand your needs
              and help you find the right solution.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT CARDS */}
      <section className="contact-details">
        <div className="contact-container">
          <div className="contact-section-heading">
            <span className="contact-label">REACH OUT TO US</span>
            <h2>We're Here to Help</h2>
            <p>Get in touch with our team through the following channels.</p>
          </div>

          <div className="contact-cards">

            <div className="contact-card">
              <div className="contact-icon">
                <MapPin size={27} />
              </div>
              <span>REGISTERED OFFICE</span>
              <h3>Visit Our Office</h3>
              <p>
                Scalda Adhesives Pvt. Ltd.<br />
                Archit Zodiac Apt, Flat No. C-901<br />
                Gangapur Road, Anandwalli Shiwar<br />
                Nashik, Maharashtra – 422013<br />
                India
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Archit+Zodiac+Apartment+Gangapur+Road+Nashik+Maharashtra+422013"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Directions <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Mail size={27} />
              </div>
              <span>EMAIL US</span>
              <h3>Let's Talk Business</h3>
              <p>
                Have a question about our products,
                technical specifications or business
                opportunities? Send us an email.
              </p>
              <a href="mailto:info@scaldaadhesives.com">
                info@scaldaadhesives.com
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-icon">
                <Globe size={27} />
              </div>
              <span>ONLINE PRESENCE</span>
              <h3>Connect Online</h3>
              <p>
                Explore our website and follow
                our LinkedIn page for company
                updates, insights and announcements.
              </p>
              <a
                href="https://www.scaldaadhesives.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                scaldaadhesives.com
                <ArrowUpRight size={17} />
              </a>
              <span className="linkedin-text">in</span>
              <a
                href="https://www.linkedin.com/company/scalda-adhesives"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn Profile
                <ArrowUpRight size={17} />
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* ENQUIRY SECTION */}
      <section className="contact-enquiry">
        <div className="contact-container enquiry-grid">

          <div className="enquiry-content">
            <span className="contact-label">HAVE A REQUIREMENT?</span>
            <h2>
              Let's Discuss Your
              <span> Adhesive Needs.</span>
            </h2>

            <p>
              Whether you need product information, samples,
              customised adhesive solutions or technical support,
              we are ready to collaborate with you.
            </p>

            <div className="enquiry-benefit">
              <div><Send size={19} /></div>
              <span>Product & Sample Enquiries</span>
            </div>

            <div className="enquiry-benefit">
              <div><Building2 size={19} /></div>
              <span>Business & Technical Collaboration</span>
            </div>

            <div className="enquiry-benefit">
              <div><Mail size={19} /></div>
              <span>General Information & Support</span>
            </div>
          </div>

          <div className="enquiry-form-box">
            <h3>Send Us an Enquiry</h3>
            <p>Fill in your details and our team can get in touch.</p>

            <form action="mailto:info@scaldaadhesives.com" method="post" encType="text/plain">
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name *</label>
                  <input type="text" name="Name" placeholder="Enter your name" required />
                </div>

                <div className="form-group">
                  <label>Company Name</label>
                  <input type="text" name="Company" placeholder="Company name" />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" name="Email" placeholder="Enter your email" required />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input type="tel" name="Phone" placeholder="Enter phone number" />
                </div>
              </div>

              <div className="form-group">
                <label>Enquiry Type</label>
                <select name="Enquiry Type" defaultValue="">
                  <option value="" disabled>Select enquiry type</option>
                  <option>Product Enquiry</option>
                  <option>Request Product Samples</option>
                  <option>Technical Support</option>
                  <option>Business Collaboration</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Your Message *</label>
                <textarea
                  name="Message"
                  rows={5}
                  placeholder="Tell us about your requirements..."
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                Send Enquiry <ArrowUpRight size={19} />
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* MAP SECTION */}
      <section className="contact-map-section">
        <div className="contact-container">
          <div className="contact-section-heading">
            <span className="contact-label">FIND US</span>
            <h2>Our Location</h2>
            <p>Visit our registered office in Nashik, Maharashtra.</p>
          </div>

          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps?q=Archit+Zodiac+Apartment,+Gangapur+Road,+Nashik,+Maharashtra+422013&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Scalda Adhesives Registered Office Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* COMPANY DETAILS */}
      <section className="contact-company">
        <div className="contact-container company-inner">
          <div>
            <span>SCALDA ADHESIVES PVT. LTD.</span>
            <h2>Driven by Innovation. Built on Trust.</h2>
          </div>
          <div className="company-cin">
            <span>Corporate Identification Number</span>
            <strong>U24290MH2022PTC390909</strong>
          </div>
        </div>
      </section>

    </main>
  );
}
