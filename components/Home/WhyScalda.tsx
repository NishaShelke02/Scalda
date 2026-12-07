
"use client";

import Link from "next/link";
import {
  Target,
  Factory,
  Settings2,
  ShieldCheck,
  Users,
  Leaf,
  ArrowUpRight,
} from "lucide-react";

import "./WhyScalda.css";

const strengths = [
  {
    number: "01",
    icon: Target,
    title: "Focused Product Expertise",
    description:
      "100% focus on HMPSA and HMA technology means deep domain mastery. We specialise in hot melt pressure-sensitive adhesive solutions rather than general-purpose adhesives.",
    tag: "SPECIALISED EXPERTISE",
  },
  {
    number: "02",
    icon: Factory,
    title: "State-of-the-Art Facility",
    description:
      "Modern manufacturing infrastructure in Nashik, designed to support precision batch production, quality control and scalable manufacturing requirements.",
    tag: "MODERN INFRASTRUCTURE",
  },
  {
    number: "03",
    icon: Settings2,
    title: "Custom Solution Development",
    description:
      "We engineer adhesive formulations around your substrate, processing speed, temperature requirements and end-use conditions instead of relying on off-the-shelf compromises.",
    tag: "TAILORED FORMULATIONS",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Consistent Quality & Reliability",
    description:
      "Strict batch-level quality control with performance testing across peel strength, tack, shear and temperature resistance to support dependable product performance.",
    tag: "QUALITY ASSURANCE",
  },
  {
    number: "05",
    icon: Users,
    title: "Agile & Responsive Team",
    description:
      "Our dynamic team focuses on quick turnaround for trials, customisation and technical support, with decision-makers directly engaged with clients.",
    tag: "CLIENT PARTNERSHIP",
  },
  {
    number: "06",
    icon: Leaf,
    title: "Sustainable Innovation",
    description:
      "Our R&D efforts explore low-VOC and eco-compatible adhesive chemistries, supporting customers as environmental expectations and regulations evolve.",
    tag: "FUTURE-READY SOLUTIONS",
  },
];

export default function WhyScalda() {
  return (
    <section className="why-scalda-section">
      <div className="why-scalda-container">

        {/* SECTION HEADING */}

        <div className="why-scalda-heading">
          <span className="why-scalda-label">
           
          </span>

          <h2>
            Our Key <span>Strengths</span>
          </h2>

          <p>
            Combining specialised adhesive expertise, modern
            manufacturing, customised formulations and a
            customer-focused approach to deliver dependable
            hot melt adhesive solutions.
          </p>
        </div>

        {/* STRENGTH CARDS */}

        <div className="why-scalda-grid">
          {strengths.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                className="why-scalda-card"
                key={item.number}
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >
                <div className="why-card-top">

                  <span className="why-card-number">
                    {item.number}
                  </span>

                  <div className="why-card-icon">
                    <Icon size={27} strokeWidth={1.8} />
                  </div>

                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="why-card-bottom">
                  <span>{item.tag}</span>

                  <ArrowUpRight
                    size={21}
                    className="why-card-arrow"
                  />
                </div>
              </article>
            );
          })}
        </div>

        </div>
    </section>
  );
}
