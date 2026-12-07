
import Link from "next/link";
import "./About.css";

const strengths = [
  {
    number: "01",
    title: "Focused Product Expertise",
    description:
      "Specialised in HMPSA and HMA technology, with a focused approach to hot melt adhesive solutions.",
  },
  {
    number: "02",
    title: "Custom Solution Development",
    description:
      "Formulations developed around substrate compatibility, processing speed, temperature requirements and end-use conditions.",
  },
  {
    number: "03",
    title: "Consistent Quality",
    description:
      "Batch-level quality checks and performance testing help maintain reliable adhesive performance.",
  },
  {
    number: "04",
    title: "Research & Innovation",
    description:
      "In-house R&D supports formulation development, application testing and continuous improvement.",
  },
  {
    number: "05",
    title: "Technical Collaboration",
    description:
      "Working with customers on product trials, application guidance and technical support.",
  },
  {
    number: "06",
    title: "Sustainable Development",
    description:
      "Ongoing development of low-VOC and eco-compatible adhesive formulations.",
  },
];

const industries = [
  "Hygiene",
  "Tapes",
  "Labels",
  "Construction",
  "Automobile",
  "Packaging",
  "Speciality Applications",
];

export default function About() {
  return (
    <main className="about-page">

      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>

        <div className="about-container about-hero-content">
          <span className="about-eyebrow">ABOUT SCALDA ADHESIVES</span>

          <h1>
            Engineering Bonds.
            <span> Enabling Industries.</span>
          </h1>

          <p>
            Specialised adhesive solutions built around innovation,
            performance and customer requirements.
          </p>

          <div className="about-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="about-overview section-padding">
        <div className="about-container overview-grid">

          <div className="overview-content">
            <span className="section-label">WHO WE ARE</span>
            <h2>
              Driving Adhesive Innovation Through
              <span> Expertise & Research</span>
            </h2>

            <p>
              Scalda Adhesives Pvt. Ltd. is a research-driven manufacturer
              of Hot Melt Pressure Sensitive Adhesives (HMPSA) and Hot Melt
              Adhesives (HMA), headquartered in Nashik, Maharashtra, India.
            </p>

            <p>
              Established in 2022, Scalda focuses on developing precision-
              engineered bonding solutions for a wide range of industrial
              applications. Our approach combines formulation expertise,
              in-house research and application-focused development.
            </p>

            <p>
              We believe that effective adhesive solutions begin with
              understanding the application. From tack performance and
              temperature resistance to substrate compatibility, our focus
              is on helping customers meet their specific bonding needs.
            </p>

            <Link href="/products" className="about-primary-btn">
              Explore Our Products <span>→</span>
            </Link>
          </div>

          <div className="overview-visual">
            <div className="overview-image">
              <img
                src="/images/scalda.jpg"
                alt="Scalda Adhesives manufacturing facility in Nashik"
              />
            </div>

            <div className="overview-experience-card">
              <strong>2022</strong>
              <span>Year Incorporated</span>
            </div>

            <div className="overview-decoration"></div>
          </div>
        </div>
      </section>

      {/* COMPANY FACTS */}
      <section className="about-facts">
        <div className="about-container facts-grid">
          <div className="fact-item">
            <span>01</span>
            <h3>HMPSA & HMA</h3>
            <p>Core Product Expertise</p>
          </div>

          <div className="fact-item">
            <span>02</span>
            <h3>2022</h3>
            <p>Year Incorporated</p>
          </div>

          <div className="fact-item">
            <span>03</span>
            <h3>Nashik, India</h3>
            <p>Headquarters & Manufacturing</p>
          </div>

          <div className="fact-item">
            <span>04</span>
            <h3>7 Industries</h3>
            <p>Application Segments</p>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="about-purpose section-padding">
        <div className="about-container">
          <div className="section-heading center-heading">
            <span className="section-label">OUR PURPOSE</span>
            <h2>Our Mission & Vision</h2>
            <p>
              Building lasting partnerships through dependable adhesive
              technology and continuous innovation.
            </p>
          </div>

          <div className="purpose-grid">
            <article className="purpose-card mission-card">
              <div className="purpose-number">01</div>
              <span>OUR MISSION</span>
              <h3>Creating Value Through Reliable Solutions</h3>
              <p>
                To provide reliable, high-performance adhesive solutions
                that drive industrial success, foster trust and create
                enduring value through innovation, sustainability and
                operational excellence.
              </p>
            </article>

            <article className="purpose-card vision-card">
              <div className="purpose-number">02</div>
              <span>OUR VISION</span>
              <h3>Setting Higher Standards in Adhesive Technology</h3>
              <p>
                To be among India&apos;s top five trusted adhesive
                manufacturers, delivering innovative, sustainable and
                high-quality solutions that set global standards and
                drive industry transformation.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* R&D */}
      <section className="about-research section-padding">
        <div className="about-container research-grid">
          <div className="research-image">
            <img
              src="/images/lab2.jpg"
              alt="Scalda Adhesives in-house research and quality control laboratory"
            />
            <div className="research-image-caption">
              In-house R&D and Quality Control Laboratory
            </div>
          </div>

          <div className="research-content">
            <span className="section-label">RESEARCH & DEVELOPMENT</span>
            <h2>
              Innovation at the
              <span> Core of Every Formulation</span>
            </h2>

            <p>
              Research and development is an important part of Scalda&apos;s
              approach to adhesive technology. Our in-house development
              work brings together polymer science, formulation chemistry
              and application engineering.
            </p>

            <p>
              Our R&D and quality control laboratory supports formulation
              development and performance evaluation before products reach
              customers.
            </p>

            <ul className="research-list">
              <li>Custom formulation engineering</li>
              <li>Polymer and resin research</li>
              <li>Peel strength, tack and shear testing</li>
              <li>Temperature resistance evaluation</li>
              <li>Substrate compatibility assessment</li>
              <li>Continuous product improvement</li>
            </ul>

            <Link href="/contact" className="about-text-link">
              Discuss Your Application <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* STRENGTHS */}
      <section className="about-strengths section-padding">
        <div className="about-container">
          <div className="section-heading">
            <span className="section-label">WHY SCALDA</span>
            <h2>What Makes Us Different</h2>
            <p>
              A focused approach to adhesive technology, product
              development and customer collaboration.
            </p>
          </div>

          <div className="strengths-grid">
            {strengths.map((item) => (
              <article className="strength-card" key={item.number}>
                <span className="strength-number">{item.number}</span>
                <div className="strength-line"></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="about-industries section-padding">
        <div className="about-container industries-inner">
          <div className="industries-heading">
            <span className="section-label">INDUSTRIES WE SERVE</span>
            <h2>
              Adhesive Solutions Across
              <span> Multiple Applications</span>
            </h2>
            <p>
              Our HMPSA and HMA solutions are developed for diverse
              industrial bonding requirements.
            </p>
          </div>

          <div className="industries-list">
            {industries.map((industry, index) => (
              <div className="industry-item" key={industry}>
                <span>0{index + 1}</span>
                <h3>{industry}</h3>
                <span className="industry-arrow">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="about-container cta-content">
          <span>LET&apos;S BUILD A STRONGER BOND</span>
          <h2>
            Looking for the Right
            <br />
            Adhesive Solution?
          </h2>
          <p>
            Connect with Scalda to discuss your application requirements,
            request product samples or explore a technical collaboration.
          </p>
          <Link href="/contact" className="about-cta-btn">
            Get in Touch <span>→</span>
          </Link>
        </div>
      </section>

    </main>
  );
}
