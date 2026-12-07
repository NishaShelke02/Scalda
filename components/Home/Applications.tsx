
"use client";

import Image from "next/image";
import Link from "next/link";
import "./Applications.css";

const applications = [
  {
    number: "01",
    title: "Hygiene & Personal Care",
    description:
      "Adhesive solutions for baby diapers, adult incontinence products, sanitary napkins and other hygiene applications.",
    image: "/images/application/hygiene.png",
    category: "HMPSA & HMA",
  },
  {
    number: "02",
    title: "Tapes & Labels",
    description:
      "Pressure-sensitive adhesive solutions for packaging tapes, masking tapes, self-adhesive labels and speciality tapes.",
    image: "/images/application/tapes.png",
    category: "HMPSA",
  },
  {
    number: "03",
    title: "Packaging & Carton Sealing",
    description:
      "Hot melt adhesive applications for carton sealing, box closing, case packing and packaging operations.",
    image: "/images/application/packaging.png",
    category: "HMA",
  },
  {
    number: "04",
    title: "Furniture & Woodworking",
    description:
      "Adhesive applications for edge banding, furniture assembly, laminating and woodworking processes.",
    image: "/images/application/furniture.png",
    category: "HMA",
  },
  {
    number: "05",
    title: "Automotive",
    description:
      "Adhesive bonding solutions for automotive interiors, selected components and assembly applications.",
    image: "/images/application/auto.png",
    category: "Speciality Adhesives",
  },
  {
    number: "06",
    title: "Construction & Speciality",
    description:
      "Adhesive applications for insulation, panels, laminates and other specialised bonding requirements.",
    image: "/images/application/construction.png",
    category: "HMA & Speciality",
  },
];

export default function Applications() {
  return (
    <section className="applications-section">
      <div className="applications-container">

        <div className="applications-heading reveal-up">
          <span className="applications-label">
            WHERE OUR ADHESIVES WORK
          </span>

          <h2>
            Adhesive <span>Applications</span>
          </h2>

          <p>
            Engineered adhesive solutions designed to meet the
            performance requirements of diverse industries.
            From everyday products to specialised industrial
            applications, Scalda supports reliable bonding
            and consistent production performance.
          </p>
        </div>

        <div className="applications-grid">
          {applications.map((item, index) => (
            <article
              className="application-card reveal-up"
              key={item.number}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              {/* IMAGE */}
              <div className="application-image">
                <Image
                  src={item.image}
                  alt={`${item.title} adhesive application`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  className="application-photo"
                />

                <span className="application-number">
                  {item.number}
                </span>

                <span className="application-category">
                  {item.category}
                </span>
              </div>

              {/* CONTENT */}
              <div className="application-content">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="application-bottom">
                  <Link
                    href="/contact"
                    className="application-link"
                    aria-label={`Enquire about ${item.title} adhesive applications`}
                  >
                    Discuss Your Requirement
                  </Link>

                  <Link
                    href="/contact"
                    className="application-arrow"
                    aria-label={`Contact Scalda about ${item.title}`}
                  >
                    ↗
                  </Link>
                </div>

              </div>
            </article>
          ))}
        </div>

        

      </div>
    </section>
  );
}
