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
                className="bg-gray-800 rounded-lg h-64 flex items-center justify-center"
              >
                <span className="text-gray-500">Screenshot {i}</span>
              </div>
            ))}
          </div>
          
          {/* Навигационные кнопки */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollToSection("testimonials")}
              className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition"
            >
              Read Reviews →
            </button>
            <button
              onClick={() => scrollToSection("cta")}
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition"
            >
              Start Project
            </button>
          </div>
        </div>
      </section>
    </FadeInWhenVisible>
  );
}
