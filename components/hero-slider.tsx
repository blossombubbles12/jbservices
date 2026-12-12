"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import { useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";

const rotationDelay = 6000;

const slides = [
  {
    label: "JB Trucking Services",
    title: "Moving Your Business Forward, One Mile at a Time.",
    description: "Trucking, freight transportation, and logistics support for the shipments that keep your business running.",
    image: "/images/jb-highway.webp",
    primary: { label: "Get a Free Quote", href: "/quote" },
    secondary: { label: "Explore Our Services", href: "/services" },
  },
  {
    label: "Freight transportation",
    title: "Freight transportation built around your shipment.",
    description: "Share your cargo, route, and delivery requirements so we can review the right transportation plan with you.",
    image: "/images/jb-yard.webp",
    primary: { label: "Get a Freight Quote", href: "/quote?service=freight-transportation" },
    secondary: { label: "Explore Freight Services", href: "/services/freight-transportation" },
  },
  {
    label: "Logistics support",
    title: "Coordinate every step of your shipment.",
    description: "Plan pickup, delivery, and site requirements with the people who will get your freight on the road and receive it.",
    image: "/images/jb-dock.webp",
    primary: { label: "Get a Logistics Quote", href: "/quote?service=logistics-support" },
    secondary: { label: "Explore Logistics Support", href: "/services/logistics-support" },
  },
];

export function HeroSlider() {
  const [active, setActive] = useState(0);

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [playback, setPlayback] = useState<boolean | null>(null);
  const [manualSelection, setManualSelection] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const playing = playback ?? !prefersReducedMotion;
  const rotating = playing && !hovered && !focused;

  useEffect(() => {
    if (!rotating) return;

    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % slides.length);
    }, rotationDelay);

    return () => window.clearTimeout(timer);
  }, [active, manualSelection, rotating]);

  function select(index: number) {
    setActive(index);
    setManualSelection((count) => count + 1);
  }

  function move(direction: number) {
    select((active + direction + slides.length) % slides.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <section className="hero hero-slider" id="home" aria-label="JB Trucking Services highlights" aria-roledescription="carousel"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setHovered(false); }}
      onFocus={() => setFocused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      {slides.map(({ image }, index) => (
        <Image key={image} src={image} alt="" fill sizes="100vw" preload={index === 0}
          className="hero-image slider-image" data-slide={index} data-current={index === active} />
      ))}
      <div className="hero-scrim" />
      {slides.map(({ label, title, description, primary, secondary }, index) => {
        const current = index === active;
        const Heading = index === 0 ? "h1" : "h2";
        return (
          <div className="shell hero-content slider-slide" key={label} id={`hero-slide-${index}`}
            role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}: ${label}`} inert={!current}>
            <Heading className="slider-title">{title}</Heading>
            <p>{description}</p>
            <div className="hero-actions flex flex-wrap gap-3">
              <Link className="button primary" href={primary.href}>{primary.label} <ArrowUpRight size={19} aria-hidden="true" /></Link>
              <Link className="button outline" href={secondary.href}>{secondary.label} <ArrowRight size={19} aria-hidden="true" /></Link>
            </div>
          </div>
        );
      })}
      <div className="shell slider-controls" role="group" aria-label="Slide controls" onKeyDown={handleKeys}>
        <button type="button" className="slider-arrow" onClick={() => setPlayback(!playing)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
        <button type="button" className="slider-arrow" onClick={() => move(-1)} aria-label="Previous slide"><ArrowLeft size={20} aria-hidden="true" /></button>
        <div className="slider-indicators">
          {slides.map(({ label }, index) => (
            <button type="button" key={label} aria-label={`Show slide ${index + 1}: ${label}`}
              aria-controls={`hero-slide-${index}`} aria-current={index === active ? "true" : undefined}
              onClick={() => select(index)}><span /></button>
          ))}
        </div>
        <button type="button" className="slider-arrow" onClick={() => move(1)} aria-label="Next slide"><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
      <span className="sr-only" aria-live={rotating ? "off" : "polite"} aria-atomic="true">Slide {active + 1} of {slides.length}: {slides[active].label}</span>
    </section>
  );
}
