"use client";
import { useEffect } from "react";
import {
  Hero,
  Features,
  Process,
  Portfolio,
  Testimonials,
  CTA,
  SectionIndicator,
} from "../components";
import { scrollToNextSection, scrollToPrevSection } from "../utils/scroll";

export default function Home() {
  // Обработка клавиатурной навигации
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowDown" || event.key === "PageDown") {
        event.preventDefault();
        scrollToNextSection();
      } else if (event.key === "ArrowUp" || event.key === "PageUp") {
        event.preventDefault();
        scrollToPrevSection();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col text-white"
      style={{
        background: `
          radial-gradient(circle at 20% 30%, rgba(37, 99, 235, 0.2), transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(139, 92, 246, 0.15), transparent 50%),
          #0f0f11
        `,
      }}
    >
      <SectionIndicator />

      {/* Snap-scroll контейнер с скрытой полосой прокрутки */}
      <div className="snap-y snap-mandatory h-screen overflow-y-scroll scrollbar-hide">
        <Hero />
        <Features />
        <Process />
        <Portfolio />
        <Testimonials />
        <CTA />
      </div>
    </div>
  );
}
