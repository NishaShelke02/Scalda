
import Link from "next/link";
import Image from "next/image";
import HomeSlider from "./HomeSlider";
import "./Home.css";
import Customers from "../Customers/Customers";
import Laboratory from "../Laboratory/Laboratory";
import Applications from "./Applications";
import ScrollReveal from "./ScrollReveal";
import WhyScalda from "./WhyScalda";
export default function Home() {
  return (
    <main className="home-page">

      {/* HERO SECTION */}
         <HomeSlider />

     
{/* COMPANY INTRODUCTION */}
<section className="home-intro section-padding">
  <div className="home-container">

   

    <ScrollReveal direction="up" className="intro-main-grid">

      <div className="intro-image">
        <Image
          src="/images/hero/company1.png"
          alt="Scalda Adhesives manufacturing facility"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="section-image"
        />
        <div className="intro-image-overlay">
          <span>SCALDA ADHESIVES PVT. LTD.</span>
          <h3>Focused on the Future of Adhesive Technology</h3>
        </div>
      </div>

      <div className="intro-content">

        <span className="intro-number">01 / WHO WE ARE</span>

        <h3>
          Advancing Adhesive
          <span> Performance</span>
        </h3>

        <p>
          Scalda Adhesives Pvt. Ltd. is an industrial adhesive
          solutions company specialising in Hot Melt Pressure
          Sensitive Adhesives (HMPSA) and Hot Melt Adhesives (HMA).
        </p>

        <p>
          With a focus on product expertise, research and
          application-oriented development, we work towards
          delivering adhesive solutions aligned with diverse
          industrial requirements.
        </p>

        <div className="intro-features">
          <div className="intro-feature">
            <span>01</span>
            <div>
              <strong>Product Expertise</strong>
              <small>Specialised HMPSA and HMA solutions</small>
            </div>
          </div>

          <div className="intro-feature">
            <span>02</span>
            <div>
              <strong>Technical Development</strong>
              <small>Application-focused product development</small>
            </div>
          </div>

          <div className="intro-feature">
            <span>03</span>
            <div>
              <strong>Quality Commitment</strong>
              <small>Focused on consistency and performance</small>
            </div>
          </div>
        </div>

        <Link href="/about" className="intro-discover">
          Discover Our Company <span>→</span>
        </Link>

      </div>
    </ScrollReveal>
  </div>
</section>

{/* WHY PARTNER WITH SCALDA */}
<section className="why-scalda-section">

  <div className="why-scalda-container">

    {/* Section Heading */}
    <ScrollReveal direction="up">
    <div className="why-scalda-heading">

     

      <h2>
        Why Partner With <span>Scalda?</span>
      </h2>

      <p className="why-scalda-subtitle">
        Innovation, Reliability, and Excellence
        <span> — In Every Batch.</span>
      </p>

      <p className="why-scalda-description">
        At Scalda, we don't just supply adhesives — we build
        technical partnerships. From formulation development
        to on-site application support, our team works alongside
        yours to deliver reliable adhesive performance and
        solutions designed for your business.
      </p>

    </div>
    </ScrollReveal>

    
    

    {/* Feature Cards */}
    <div className="why-scalda-grid">

      {/* Card 1 */}
      <div className="why-scalda-card">

        <div className="why-card-top">
          <span className="why-card-number">01</span>
          <div className="why-card-icon">⚙</div>
        </div>

        <h3>Dedicated Technical Support</h3>

        <p>
          Our experienced chemists and application engineers
          provide end-to-end technical guidance, from product
          selection to process integration.
        </p>

        <div className="why-card-bottom">
          <span>TECHNICAL EXPERTISE</span>
          <span className="why-card-arrow">↗</span>
        </div>

      </div>

      {/* Card 2 */}
      <div className="why-scalda-card">

        <div className="why-card-top">
          <span className="why-card-number">02</span>
          <div className="why-card-icon">⚗</div>
        </div>

        <h3>Trial Formulations</h3>

        <p>
          We provide laboratory samples and production trials
          to help validate adhesive performance and application
          suitability before full-scale implementation.
        </p>

        <div className="why-card-bottom">
          <span>TEST BEFORE SCALE</span>
          <span className="why-card-arrow">↗</span>
        </div>

      </div>

      {/* Card 3 */}
      <div className="why-scalda-card">

        <div className="why-card-top">
          <span className="why-card-number">03</span>
          <div className="why-card-icon">▥</div>
        </div>

        <h3>Scalable Supply</h3>

        <p>
          Our manufacturing approach is designed to support
          changing production requirements, consistent quality
          and growing business volumes.
        </p>

        <div className="why-card-bottom">
          <span>BUILT TO GROW</span>
          <span className="why-card-arrow">↗</span>
        </div>

      </div>

      {/* Card 4 */}
      <div className="why-scalda-card">

        <div className="why-card-top">
          <span className="why-card-number">04</span>
          <div className="why-card-icon">✦</div>
        </div>

        <h3>Indian Manufacturing Advantage</h3>

        <p>
          Made-in-India HMPSA solutions combining global-grade
          quality objectives, competitive pricing and responsive
          delivery capabilities.
        </p>

        <div className="why-card-bottom">
          <span>MADE IN INDIA</span>
          <span className="why-card-arrow">↗</span>
        </div>

      </div>

    </div>
     {/* WHY SCALDA - OUR KEY STRENGTHS */}
      <WhyScalda />
      {/* LABORATORY & TESTING */}
      <Laboratory />

    {/* ADHESIVE APPLICATIONS */}
<Applications />

{/* OUR CUSTOMERS */}
<Customers />


    {/* Bottom CTA */}
    <div className="why-scalda-cta">

      <div>
        <span>LET'S BUILD A STRONGER PARTNERSHIP</span>
        <h3>Looking for the Right Adhesive Solution?</h3>
        <p>
          Let's work together to find the right solution
          for your application.
        </p>
      </div>

      <Link href="/contact" className="why-scalda-btn">
        Talk to Our Team <span>→</span>
      </Link>

    </div>

  </div>

</section>
    


    </main>
  );
}
