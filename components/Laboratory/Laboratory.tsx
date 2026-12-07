
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import "./Laboratory.css";

const instruments = [
  {
    number: "01",
    name: "Peel / Tensile Tester",
    image: "/images/products/peel.jpeg",
    description: "Evaluates adhesive peel strength and tensile performance.",
  },
  {
    number: "02",
    name: "Lab Coating Machine",
    image: "/images/products/coating.jpeg",
    description: "Supports controlled adhesive coating and sample preparation.",
  },
  {
    number: "03",
    name: "Shear Tester",
    image: "/images/products/shear-tester.jpeg",
    description: "Measures shear adhesion performance under applied load.",
  },
  {
    number: "04",
    name: "Loop Tack Tester",
    image: "/images/products/loop.jpeg",
    description: "Assesses the initial tack properties of adhesives.",
  },
  {
    number: "05",
    name: "Brookfield Viscometer",
    image: "/images/products/brook.jpeg",
    description: "Measures adhesive melt viscosity.",
  },
  {
    number: "06",
    name: "Hot Air Oven",
    image: "/images/products/Hot.jpeg",
    description: "Supports controlled temperature testing.",
  },
  {
    number: "07",
    name: "Probe Tack / Rolling Ball",
    image: "/images/products/prob.jpeg",
    description: "Evaluates tack and initial adhesive response.",
  },
  {
    number: "08",
    name: "Ring & Ball Apparatus",
    image: "/images/products/ring.jpeg",
    description: "Determines adhesive softening point.",
  },
];

const testingCapabilities = [
  "Peel Strength (180° & 90°)",
  "Loop Tack",
  "Probe Tack",
  "Shear Adhesion Failure Temperature (SAFT)",
  "Melt Viscosity",
  "Softening Point",
  "Temperature Cycling",
  "Coat Weight Analysis",
  "Ring & Ball Softening Point",
];

export default function Laboratory() {
  return (
    <section className="laboratory-section">
      <div className="laboratory-container">

        <div className="laboratory-heading">
          <span className="laboratory-label">
            <span></span> RESEARCH & DEVELOPMENT
          </span>

          <h2>
            In-House R&D & <span>Quality Control Laboratory</span>
          </h2>

          <p>
            Our dedicated laboratory is equipped with industry-standard
            instruments for comprehensive adhesive testing — ensuring every
            batch meets the exact performance specifications our clients depend on.
          </p>
        </div>

        <div className="laboratory-layout">
          <div className="laboratory-instruments">
            <div className="laboratory-subheading">
              <h3>Our Laboratory Instruments</h3>
              <p>Precision testing. Consistent quality.</p>
            </div>

            <div className="laboratory-grid">
              {instruments.map((item) => (
                <article className="laboratory-card" key={item.number}>
                  <div className="laboratory-image">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 600px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      className="laboratory-photo"
                    />
                    <span className="laboratory-number">{item.number}</span>
                  </div>

                  <div className="laboratory-card-content">
                    <h4>{item.name}</h4>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="laboratory-testing">
            <span className="testing-label">QUALITY ASSURANCE</span>
            <h3>Comprehensive Adhesive Testing</h3>

            <p>
              Our testing capabilities help evaluate key adhesive properties
              and support consistent product performance.
            </p>

            <ul>
              {testingCapabilities.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link href="/research" className="laboratory-link">
              Explore Our R&D <ArrowUpRight size={18} />
            </Link>
          </aside>
        </div>

        
      </div>
    </section>
  );
}
