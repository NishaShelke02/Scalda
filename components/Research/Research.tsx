
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FlaskConical,
  Atom,
  Leaf,
  Microscope,
  Settings,
  Users,
  ArrowUpRight,
  Thermometer,
  ShieldCheck,
  TestTube2,
  Lightbulb,
} from "lucide-react";

import "./Research.css";

const researchAreas = [
  {
    number: "01",
    icon: FlaskConical,
    title: "Custom Formulation Engineering",
    description:
      "Every client application receives a tailored adhesive formulation. We engineer solutions based on specific bonding, processing and performance requirements rather than relying only on off-the-shelf products.",
    tag: "CUSTOM SOLUTIONS",
  },
  {
    number: "02",
    icon: Atom,
    title: "Polymer & Resin Research",
    description:
      "Ongoing research into SBC-based thermoplastic elastomers including SIS, SBS and SEBS, APAO materials, and tackifier resin compatibility for demanding adhesive applications.",
    tag: "MATERIAL SCIENCE",
  },
  {
    number: "03",
    icon: Leaf,
    title: "Sustainability Innovation",
    description:
      "Development of low-VOC, eco-friendly and bio-compatible HMPSA variants to support greener manufacturing practices and evolving environmental requirements.",
    tag: "SUSTAINABLE FUTURE",
  },
  {
    number: "04",
    icon: Microscope,
    title: "Application Simulation Lab",
    description:
      "Testing protocols designed to replicate real-world conditions, including peel strength, shear resistance, temperature cycling and substrate compatibility.",
    tag: "PERFORMANCE TESTING",
  },
  {
    number: "05",
    icon: Settings,
    title: "Continuous Improvement",
    description:
      "Rigorous quality control testing of production batches helps maintain product consistency, reliability and performance for high-speed manufacturing operations.",
    tag: "QUALITY EXCELLENCE",
  },
  {
    number: "06",
    icon: Users,
    title: "Industry Collaboration",
    description:
      "Working alongside client technical teams through co-development, trial formulations, application guidance and on-site technical support.",
    tag: "TECHNICAL PARTNERSHIP",
  },
];

const testingFeatures = [
  {
    icon: ShieldCheck,
    title: "Peel Strength",
    description: "Evaluating adhesive bonding and peel performance.",
  },
  {
    icon: Settings,
    title: "Shear Resistance",
    description: "Assessing holding power under applied stress.",
  },
  {
    icon: Thermometer,
    title: "Temperature Cycling",
    description: "Performance testing across -20°C to 90°C.",
  },
  {
    icon: TestTube2,
    title: "Substrate Compatibility",
    description: "Testing compatibility across different materials.",
  },
];

export default function RD() {
  return (
    <main className="rd-page">

      {/* ================= HERO ================= */}

      <section className="rd-hero">
        <div className="rd-hero-bg"></div>

        <div className="rd-container rd-hero-content">
          <span className="rd-eyebrow">
            INNOVATION • SCIENCE • PERFORMANCE
          </span>

          <h1>
            Research &
            <span> Development</span>
          </h1>

          <p>
            Engineering the next generation of adhesive solutions
            through polymer science, formulation chemistry and
            application-driven innovation.
          </p>

          <div className="rd-hero-buttons">
            <Link href="#research-areas" className="rd-primary-btn">
              Explore Our Research <ArrowUpRight size={18} />
            </Link>

            <Link href="/contact" className="rd-outline-btn">
              Connect With Our Team
            </Link>
          </div>

          <div className="rd-hero-bottom">
            <span>SCALDA ADHESIVES</span>
            <span>HMPSA SPECIALISTS</span>
          </div>
        </div>

        <div className="rd-hero-decoration">
          <div className="rd-orbit rd-orbit-one"></div>
          <div className="rd-orbit rd-orbit-two"></div>
          <div className="rd-orbit rd-orbit-three"></div>
          <div className="rd-orbit-core">
            <FlaskConical size={40} />
          </div>
        </div>
      </section>

      {/* ================= INTRODUCTION ================= */}

      <section className="rd-intro rd-section">
        <div className="rd-container rd-intro-grid">

          <div className="rd-intro-image">
            <Image
              src="/images/lab2.jpg"
              alt="Scalda Adhesives research and development laboratory"
              width={700}
              height={550}
              priority
            />

            <div className="rd-image-caption">
              <FlaskConical size={22} />
              <div>
                <strong>Research Driven</strong>
                <span>Innovation in Adhesive Technology</span>
              </div>
            </div>
          </div>

          <div className="rd-intro-content">
            <span className="rd-section-label">
              OUR INNOVATION APPROACH
            </span>

            <h2>
              The Science Behind
              <span> Better Adhesives.</span>
            </h2>

            <p>
              R&D is the heartbeat of Scalda Adhesives. Our in-house
              development team operates at the intersection of
              polymer science, formulation chemistry and application
              engineering.
            </p>

            <p>
              This integrated approach enables us to respond to
              evolving market needs, develop customised adhesive
              solutions and support demanding industrial applications.
            </p>

            <div className="rd-intro-points">
              <div>
                <span>01</span>
                <strong>Scientific Formulation</strong>
              </div>

              <div>
                <span>02</span>
                <strong>Application Engineering</strong>
              </div>

              <div>
                <span>03</span>
                <strong>Performance Validation</strong>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ================= RESEARCH AREAS ================= */}

      <section
        className="rd-research rd-section"
        id="research-areas"
      >
        <div className="rd-container">

          <div className="rd-heading">
            <span className="rd-section-label">
              OUR CORE CAPABILITIES
            </span>

            <h2>
              Research & Development
              <span> Focus Areas</span>
            </h2>

            <p>
              Our research capabilities combine material science,
              customised formulation and practical application
              engineering to deliver dependable adhesive solutions.
            </p>
          </div>

          <div className="rd-research-grid">
            {researchAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  className="rd-card"
                  key={item.number}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <div className="rd-card-top">
                    <span className="rd-card-number">
                      {item.number}
                    </span>

                    <div className="rd-card-icon">
                      <Icon size={27} strokeWidth={1.8} />
                    </div>
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="rd-card-bottom">
                    <span>{item.tag}</span>
                    <ArrowUpRight
                      size={21}
                      className="rd-card-arrow"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= POLYMER RESEARCH ================= */}

      <section className="rd-polymer rd-section">
        <div className="rd-container rd-polymer-grid">

          <div className="rd-polymer-content">
            <span className="rd-section-label">
              MATERIAL SCIENCE & TECHNOLOGY
            </span>

            <h2>
              Advancing Polymer &
              <span> Resin Technology</span>
            </h2>

            <p>
              Our research explores advanced polymer systems and
              tackifier resin compatibility to develop adhesive
              formulations for challenging industrial requirements.
            </p>

            <div className="rd-polymer-list">
              <div>
                <span className="rd-check">01</span>
                <div>
                  <h4>SIS – Styrene Isoprene Styrene</h4>
                  <p>Research into SBC-based thermoplastic elastomers.</p>
                </div>
              </div>

              <div>
                <span className="rd-check">02</span>
                <div>
                  <h4>SBS – Styrene Butadiene Styrene</h4>
                  <p>Exploring polymer properties and formulation compatibility.</p>
                </div>
              </div>

              <div>
                <span className="rd-check">03</span>
                <div>
                  <h4>SEBS – Styrene Ethylene Butylene Styrene</h4>
                  <p>Investigating polymer systems for specialised adhesive needs.</p>
                </div>
              </div>

              <div>
                <span className="rd-check">04</span>
                <div>
                  <h4>APAO & Tackifier Resins</h4>
                  <p>Research into amorphous polyolefins and resin compatibility.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rd-polymer-image">
            <Image
              src="/images/scalda-facility.jpg"
              alt="Scalda Adhesives manufacturing and material research"
              width={650}
              height={700}
            />

            <div className="rd-polymer-overlay">
              <Atom size={35} />
              <span>POLYMER SCIENCE</span>
              <strong>Engineered for Performance</strong>
            </div>
          </div>

        </div>
      </section>

      {/* ================= TESTING LAB ================= */}

      <section className="rd-testing rd-section">
        <div className="rd-container">

          <div className="rd-heading">
            <span className="rd-section-label">
              TESTING & VALIDATION
            </span>

            <h2>
              Testing Beyond
              <span> Expectations.</span>
            </h2>

            <p>
              We evaluate adhesive performance under controlled
              testing conditions designed to represent real-world
              application challenges.
            </p>
          </div>

          <div className="rd-testing-layout">

            <div className="rd-testing-image">
              <Image
                src="/images/scalda-lab.jpg"
                alt="Adhesive testing and laboratory evaluation"
                width={700}
                height={550}
              />

              <div className="rd-temperature">
                <Thermometer size={30} />
                <div>
                  <span>TESTING TEMPERATURE RANGE</span>
                  <strong>-20°C to 90°C</strong>
                </div>
              </div>
            </div>

            <div className="rd-testing-features">
              {testingFeatures.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div className="rd-testing-item" key={item.title}>
                    <div className="rd-testing-icon">
                      <Icon size={25} />
                    </div>

                    <div>
                      <span>0{index + 1}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* ================= SUSTAINABILITY ================= */}

      <section className="rd-sustainability">
        <div className="rd-container rd-sustainability-inner">

          <div className="rd-sustainability-icon">
            <Leaf size={38} />
          </div>

          <div className="rd-sustainability-content">
            <span>INNOVATING FOR A GREENER FUTURE</span>

            <h2>
              Sustainability Through
              <strong> Smarter Chemistry.</strong>
            </h2>

            <p>
              We are focused on the development of low-VOC,
              eco-friendly and bio-compatible HMPSA variants,
              supporting the transition towards more sustainable
              manufacturing practices.
            </p>
          </div>

          <div className="rd-sustainability-decoration">
            <Leaf size={140} />
          </div>

        </div>
      </section>

      {/* ================= COLLABORATION ================= */}

      <section className="rd-collaboration rd-section">
        <div className="rd-container rd-collaboration-inner">

          <div>
            <span className="rd-section-label">
              PARTNER WITH SCALDA
            </span>

            <h2>
              Let's Engineer Your
              <span> Next Adhesive Solution.</span>
            </h2>

            <p>
              Collaborate with our technical team for customised
              formulations, application trials and adhesive
              development support.
            </p>
          </div>

          <Link href="/contact" className="rd-primary-btn">
            Discuss Your Project
            <ArrowUpRight size={19} />
          </Link>

        </div>
      </section>

    </main>
  );
}
