
import Link from "next/link";
import "./Quality.css";

const testCategories = [
  {
    title: "Physical Testing",
    description: "Evaluating the physical properties of adhesive products.",
    tests: [
      ["Viscosity Test", "Checks the flow and consistency of adhesives."],
      ["Density Test", "Measures the mass per unit volume."],
      ["Appearance Test", "Checks colour, texture and uniformity."],
    ],
  },
  {
    title: "Performance Testing",
    description: "Evaluating bonding strength and product performance.",
    tests: [
      ["Bond Strength", "Evaluates the strength of adhesive bonding."],
      ["Peel Strength", "Measures resistance to peeling forces."],
      ["Tack Test", "Checks the initial stickiness of adhesives."],
    ],
  },
  {
    title: "Durability Testing",
    description: "Checking product reliability under different conditions.",
    tests: [
      ["Heat Resistance", "Evaluates performance at elevated temperatures."],
      ["Water Resistance", "Checks resistance to moisture exposure."],
      ["Stability Test", "Monitors product consistency over time."],
    ],
  },
];

const assuranceItems = [
  {
    title: "Consistent Quality",
    text: "A systematic approach to maintaining product quality and consistency.",
  },
  {
    title: "Process Control",
    text: "Careful monitoring of manufacturing and testing processes.",
  },
  {
    title: "Continuous Improvement",
    text: "Ongoing efforts to improve product performance and reliability.",
  },
];

const instruments = [
  "Digital Viscometer",
  "Universal Testing Machine",
  "Peel Strength Tester",
  "Tack Tester",
  "Digital Weighing Balance",
  "Temperature Testing Equipment",
];

export default function Quality() {
  return (
    <main className="qt-page">

      {/* HERO */}
      <section className="qt-hero">
        <div className="qt-hero-grid" />

        <div className="qt-seal-wrap" aria-label="ISO 9001 quality seal">
          <div className="qt-seal">
            <span className="qt-seal-top">QUALITY SYSTEM</span>
            <strong>ISO</strong>
            <span className="qt-seal-mid">9001:2015</span>
            <span className="qt-seal-id">QUALITY FOCUSED</span>
          </div>
          <div className="qt-seal-shadow" />
        </div>

        <div className="qt-container qt-hero-content">
          <span className="qt-eyebrow">QUALITY & EXCELLENCE</span>

          <h1>
            Quality That
            <span>Builds Trust.</span>
          </h1>

          <p>
            At Scalda Adhesives, quality is at the heart of everything we do.
            We focus on product consistency, performance and reliability
            through systematic quality checks and testing.
          </p>

          <div className="qt-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Quality & Testing</span>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="qt-stats-band">
        <div className="qt-container qt-stats">
          <div className="qt-stat">
            <strong>Quality First</strong>
            <span>Focus on product standards</span>
          </div>
          <div className="qt-stat">
            <strong>Testing</strong>
            <span>Product performance checks</span>
          </div>
          <div className="qt-stat">
            <strong>Consistency</strong>
            <span>Reliable product quality</span>
          </div>
          <div className="qt-stat">
            <strong>Improvement</strong>
            <span>Continuous process development</span>
          </div>
        </div>
      </section>

      {/* WHAT WE TEST */}
      <section className="qt-tests qt-section">
        <div className="qt-container">
          <div className="qt-heading">
            <span className="qt-label">OUR TESTING PROCESS</span>
            <h2>What We Test</h2>
            <p>
              Our testing approach focuses on important product properties
              to support consistent quality and dependable adhesive
              performance.
            </p>
          </div>

          <div className="qt-test-grid">
            {testCategories.map((category) => (
              <article className="qt-test-card" key={category.title}>
                <header>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </header>

                <ul>
                  {category.tests.map(([name, description]) => (
                    <li key={name}>
                      <strong>{name}</strong>
                      <span>{description}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY ASSURANCE */}
      <section className="qt-assurance qt-section">
        <div className="qt-container">
          <div className="qt-heading">
            <span className="qt-label">OUR COMMITMENT</span>
            <h2>Quality Assurance</h2>
            <p>
              We believe that quality is not just a final inspection.
              It is a continuous process throughout product development
              and manufacturing.
            </p>
          </div>

          <div className="qt-assurance-grid">
            {assuranceItems.map((item) => (
              <article className="qt-assurance-card" key={item.title}>
                <span className="qt-card-number">0{assuranceItems.indexOf(item) + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TEMPERATURE AND SUBSTRATES */}
      <section className="qt-range qt-section">
        <div className="qt-container qt-range-grid">
          <div>
            <span className="qt-label">PRODUCT PERFORMANCE</span>
            <h2>Designed for Reliable Bonding</h2>
            <p>
              Adhesive performance can depend on the application,
              surface material and environmental conditions.
              Our quality approach considers these factors when
              evaluating product suitability.
            </p>

            <ul className="qt-substrates">
              <li>Wood</li>
              <li>Paper</li>
              <li>Packaging</li>
              <li>Industrial Surfaces</li>
              <li>Other Suitable Materials</li>
            </ul>
          </div>

          <div className="qt-gauge">
            <span className="qt-label">QUALITY CONTROL</span>
            <h3>Performance Evaluation</h3>
            <p>
              Product properties are evaluated according to
              applicable requirements and testing procedures.
            </p>

            <div className="qt-gauge-track">
              <div className="qt-gauge-fill" />
            </div>

            <div className="qt-gauge-labels">
              <span>Testing</span>
              <span>Evaluation</span>
            </div>

            <p className="qt-gauge-note">
              A systematic approach to product quality.
            </p>
          </div>
        </div>
      </section>

      {/* THE LABORATORY */}
      <section className="qt-lab qt-section">
        <div className="qt-container qt-lab-inner">
          <div className="qt-lab-content">
            <span className="qt-label">OUR FACILITIES</span>
            <h2>The Laboratory</h2>
            <p>
              Our quality-testing environment supports the evaluation
              of adhesive properties through appropriate testing
              equipment and controlled procedures.
            </p>
            <p>
              Testing and evaluation help us understand product
              characteristics and maintain a consistent approach
              to quality.
            </p>

            <Link href="/contact" className="qt-text-link">
              Contact Our Team <span>→</span>
            </Link>
          </div>

          <div className="qt-lab-visual">
            <div className="qt-lab-image">
              <span>QUALITY TESTING FACILITY</span>
            </div>

            <ul className="qt-instruments">
              {instruments.map((instrument) => (
                <li key={instrument}>{instrument}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="qt-cta">
        <div className="qt-container qt-cta-content">
          <div>
            <span>LET'S BUILD QUALITY TOGETHER</span>
            <h2>Looking for Reliable Adhesive Solutions?</h2>
            <p>
              Connect with Scalda Adhesives to discuss your product
              requirements and application needs.
            </p>
          </div>

          <Link href="/contact" className="qt-btn">
            Get in Touch <span>→</span>
          </Link>
        </div>
      </section>

    </main>
  );
}
