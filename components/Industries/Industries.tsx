
import Link from "next/link";
import "./Industries.css";

const customers = [
  {
    number: "01",
    name: "GreenShield",
    industry: "Building & Construction",
    image: "/images/hero/Green.png",
    description:
      "A company associated with waterproofing and protective membrane solutions for building and construction requirements.",
    applications: [
      "Waterproofing membranes",
      "Protective materials",
      "Construction applications",
    ],
  },
  {
    number: "02",
    name: "Antolin",
    industry: "Automotive",
    image: "/images/hero/Antolin.png",
    description:
      "An automotive interiors company developing components and systems for vehicle interiors, including headliners, door systems and cockpit solutions.",
    applications: [
      "Automotive interior bonding",
      "Headliner assembly",
      "Interior component attachment",
    ],
  },
  {
    number: "03",
    name: "Torchtar",
    industry: "Construction & Waterproofing",
    image: "/images/hero/Torchtar.jpg",
    description:
      "A manufacturer associated with bituminous waterproofing products and membrane solutions for construction and infrastructure.",
    applications: [
      "Waterproofing systems",
      "Bituminous membranes",
      "Construction materials",
    ],
  },
  {
    number: "04",
    name: "Dai & Raps",
    industry: "Industry details to be confirmed",
    image: "/images/hero/Dai.jpg",
    description:
      "A valued name featured in the Scalda Adhesives customer portfolio. Further company and industry details can be added after confirmation.",
    applications: [
      "Customer partnership",
      "Technical requirements",
      "Application details to be confirmed",
    ],
  },
  {
    number: "05",
    name: "H R Hygiene Products Ltd.",
    industry: "Personal Hygiene",
    image: "/images/hero/HR.png",
    description:
      "A personal hygiene products manufacturer associated with products such as sanitary napkins, baby diapers and adult care products.",
    applications: [
      "Hygiene product assembly",
      "Core and component bonding",
      "Elastic attachment applications",
    ],
  },
  {
    number: "06",
    name: "Vaishali Hygiene Products",
    industry: "Feminine Hygiene",
    image: "/images/hero/vaishali.png",
    description:
      "A manufacturer of feminine hygiene products, with a focus on product quality, consumer well-being and hygiene solutions.",
    applications: [
      "Sanitary napkin manufacturing",
      "Feminine hygiene products",
      "Product component bonding",
    ],
  },
];

const capabilities = [
  {
    number: "01",
    title: "Hygiene Applications",
    description:
      "Adhesive solutions designed for hygiene product construction, elastic attachment and component bonding.",
  },
  {
    number: "02",
    title: "Automotive Applications",
    description:
      "Bonding solutions for automotive interiors, headliners, insulation materials and component assembly.",
  },
  {
    number: "03",
    title: "Construction Applications",
    description:
      "Adhesive technologies for waterproofing, insulation, membranes and demanding construction applications.",
  },
];

export default function Industries() {
  return (
    <main className="industries-page">
      {/* HERO */}
      <section className="customer-hero">
        <div className="customer-hero-overlay"></div>

        <div className="customer-hero-content">
          <span className="customer-eyebrow">
            OUR CUSTOMER NETWORK
          </span>

          <h1>
            Strong Partnerships.
            <span> Stronger Bonds.</span>
          </h1>

          <p>
            Building meaningful industrial relationships through
            adhesive technology, product expertise and a commitment
            to quality.
          </p>

          <div className="customer-hero-actions">
            <Link href="#our-customers" className="customer-primary-btn">
              Explore Our Customers
            </Link>

            <Link href="/contact" className="customer-outline-btn">
              Connect With Us
            </Link>
          </div>
        </div>

        <div className="customer-hero-bottom">
          <span>SCALDA ADHESIVES PVT. LTD.</span>
          <span>HMPSA & HMA SPECIALISTS</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="customer-intro section-padding">
        <div className="customer-intro-label">
          <span></span>
          OUR VALUED CUSTOMERS
        </div>

        <div className="customer-intro-grid">
          <h2>
            Partnerships Built on
            <span> Trust & Technology</span>
          </h2>

          <p>
            At Scalda Adhesives, we believe strong business
            relationships are built through reliability, technical
            understanding and continuous innovation. Our customer
            portfolio represents businesses across different
            industrial sectors.
            <br />
            <br />
            We focus on understanding application requirements and
            developing adhesive solutions that support manufacturing
            performance and product quality.
          </p>
        </div>
      </section>

      {/* CUSTOMER CARDS */}
      <section
        className="customers-section section-padding"
        id="our-customers"
      >
        <div className="section-heading">
          <div>
            <span className="customer-eyebrow dark">
              INDUSTRY RELATIONSHIPS
            </span>
            <h2>
              Our <span>Customers</span>
            </h2>
          </div>

          <p>
            A look at the companies featured in our customer
            portfolio and the industries they represent.
          </p>
        </div>

        <div className="customers-grid">
          {customers.map((customer) => (
            <article className="customer-card" key={customer.number}>
              <div className="customer-card-top">
                <span className="customer-number">
                  {customer.number}
                </span>

                <span className="customer-industry">
                  {customer.industry}
                </span>
              </div>

              <div className="customer-logo-box">
                <img
                  src={customer.image}
                  alt={`${customer.name} logo`}
                  loading="lazy"
                />
              </div>

              <div className="customer-card-content">
                <h3>{customer.name}</h3>

                <p className="customer-description">
                  {customer.description}
                </p>

                <div className="customer-applications">
                  <h4>Industry Focus</h4>

                  <ul>
                    {customer.applications.map((application) => (
                      <li key={application}>
                        <span className="application-dot"></span>
                        {application}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="customer-card-footer">
                <span>SCALDA ADHESIVES</span>
                <span>INDUSTRY PARTNERSHIP</span>
              </div>
            </article>
          ))}
        </div>

        <p className="customer-disclaimer">
          Industry focus describes the customers' publicly available
          business activities and relevant application areas. Specific
          adhesive products supplied by Scalda to individual customers
          are not identified here.
        </p>
      </section>

      {/* INDUSTRY CAPABILITIES */}
      <section className="customer-capabilities section-padding">
        <div className="section-heading">
          <div>
            <span className="customer-eyebrow dark">
              OUR TECHNICAL EXPERTISE
            </span>
            <h2>
              Industries We <span>Understand</span>
            </h2>
          </div>

          <p>
            Our HMPSA and HMA technologies are developed to address
            different industrial bonding requirements.
          </p>
        </div>

        <div className="capabilities-grid">
          {capabilities.map((item) => (
            <div className="capability-card" key={item.number}>
              <span className="capability-number">
                {item.number}
              </span>

              <div className="capability-icon">
                {item.number === "01" && "✦"}
                {item.number === "02" && "⚙"}
                {item.number === "03" && "⌂"}
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <span className="capability-line"></span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="customer-cta">
        <div className="customer-cta-content">
          <span className="customer-eyebrow">
            LET'S BUILD SOMETHING STRONGER
          </span>

          <h2>
            Looking for the Right
            <span> Adhesive Solution?</span>
          </h2>

          <p>
            Discuss your application requirements with our team.
            Let's explore the right bonding solution for your business.
          </p>

          <Link href="/contact" className="customer-primary-btn">
            Talk to Our Team
            <span> →</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
