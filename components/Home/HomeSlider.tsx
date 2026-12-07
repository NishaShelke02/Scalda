
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./HomeSlider.css";

const slides = [
  {
    image: "/images/products/glue.jpeg",
    label: "ADVANCED HOT MELT ADHESIVE SOLUTIONS",
    title: "Bonding Innovation.",
    highlight: "Building Possibilities.",
    description:
      "Delivering specialised HMPSA and hot melt adhesive solutions for evolving industrial applications.",
  },
  {
    image: "/images/hero/machine.png",
    label: "ADVANCED MANUFACTURING",
    title: "Precision in Every",
    highlight: "Production Process.",
    description:
      "Focused manufacturing processes designed around quality, consistency and industrial requirements.",
  },
  {
    image: "/images/hero/home.jpeg",
    label: "RESEARCH & DEVELOPMENT",
    title: "Innovation Through",
    highlight: "Technical Excellence.",
    description:
      "Exploring adhesive technologies and application-focused product development for better bonding.",
  },
  {
    image: "/images/hero/home.png",
    label: "ENGINEERED FOR PERFORMANCE",
    title: "Solutions That",
    highlight: "Bring Industries Together.",
    description:
      "Discover specialised hot melt adhesive technologies for diverse industrial applications.",
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Automatic slide change
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveIndex(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  const currentSlide = slides[activeIndex];

  return (
    <section className="home-hero-slider">

      {/* Background Images */}
      <div className="slider-background">
        {slides.map((slide, index) => (
          <div
            className={`slider-image ${
              activeIndex === index ? "slider-image-active" : ""
            }`}
            key={slide.image}
          >
            <Image
              src={slide.image}
              alt={`Scalda Adhesives - ${slide.label}`}
              fill
              priority={index === 0}
              sizes="100vw"
              className="hero-slide-img"
            />
          </div>
        ))}
      </div>

      {/* Dark Overlay */}
      <div className="slider-overlay"></div>

      {/* Main Content */}
      <div className="slider-container">

        <div className="slider-content" key={activeIndex}>
          <span className="slider-label">
            <span className="label-line"></span>
            {currentSlide.label}
          </span>

          <h1>
            {currentSlide.title}
            <br />
            <span>{currentSlide.highlight}</span>
          </h1>

          <p>{currentSlide.description}</p>

          <div className="slider-buttons">
            <Link href="/products" className="slider-primary-btn">
              Explore Our Products <span>→</span>
            </Link>

            <Link href="/contact" className="slider-outline-btn">
              Contact Our Team
            </Link>
          </div>
        </div>

        {/* Bottom Information */}
        <div className="slider-bottom">
          <div className="slider-company">
            <span>SCALDA ADHESIVES PVT. LTD.</span>
            <span>ENGINEERED FOR PERFORMANCE</span>
          </div>

          {/* Animated Progress Bars */}
          <div className="slider-progress">
            {slides.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                className={`progress-item ${
                  activeIndex === index ? "progress-active" : ""
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
              >
                <span className="progress-fill"></span>
              </button>
            ))}
          </div>

          <div className="slider-count">
            <strong>0{activeIndex + 1}</strong>
            <span>/ 0{slides.length}</span>
          </div>
        </div>
      </div>

      {/* Previous / Next Buttons */}
      <button
        type="button"
        className="slider-arrow slider-prev"
        onClick={previousSlide}
        aria-label="Previous slide"
      >
        &#8592;
      </button>

      <button
        type="button"
        className="slider-arrow slider-next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        &#8594;
      </button>

      {/* Vertical Side Label */}
      <div className="slider-side-text">
        INDUSTRIAL ADHESIVE TECHNOLOGY
      </div>

    </section>
  );
}
