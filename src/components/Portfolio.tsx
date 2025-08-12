"use client";
import { FadeInWhenVisible } from "./FadeInWhenVisible";
import { scrollToSection } from "../utils/scroll";

export function Portfolio() {
  return (
    <FadeInWhenVisible>
      <section
        id="portfolio"
        className="snap-start min-h-screen flex flex-col justify-center py-20 bg-transparent"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 md:hidden">Our work</h2>
          <div className="grid gap-8 md:grid-cols-3 mb-12">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl h-64 flex items-center justify-center hover:bg-white/15 transition-all duration-300 hover:scale-105"
              >
                <span className="text-gray-300">Screenshot {i}</span>
              </div>
            ))}
          </div>

          {/* Навигационные кнопки */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollToSection("testimonials")}
              className="bg-white/10 backdrop-blur-xl text-white px-6 py-3 rounded-2xl border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              Read Reviews →
            </button>
            <button
              onClick={() => scrollToSection("cta")}
              className="bg-blue-500/80 backdrop-blur-xl text-white px-6 py-3 rounded-2xl border border-blue-400/30 shadow-2xl hover:bg-blue-500/90 transition-all duration-300 hover:scale-105"
            >
              Start Project
            </button>
          </div>
        </div>
      </section>
    </FadeInWhenVisible>
  );
}
