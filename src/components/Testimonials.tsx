"use client";
import { FadeInWhenVisible } from "./FadeInWhenVisible";
import { scrollToSection } from "../utils/scroll";

const testimonials = [
  {
    quote: "An amazing team! They built an app our clients truly love.",
    author: "John P.",
  },
  {
    quote: "Exceeded expectations. Fast, high quality, on schedule.",
    author: "Anna K.",
  },
];

export function Testimonials() {
  return (
    <FadeInWhenVisible>
      <section
        id="testimonials"
        className="snap-start min-h-screen flex flex-col justify-center py-20 bg-transparent"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 md:hidden">Client reviews</h2>
          <div className="grid gap-8 md:grid-cols-2 mb-12">
            {testimonials.map((testimonial, i) => (
              <blockquote
                key={i}
                className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 hover:scale-105"
              >
                <p className="text-gray-200 italic">"{testimonial.quote}"</p>
                <footer className="mt-4 text-sm font-semibold text-gray-300">
                  — {testimonial.author}
                </footer>
              </blockquote>
            ))}
          </div>

          {/* Навигационные кнопки */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollToSection("cta")}
              className="bg-blue-500/80 backdrop-blur-xl text-white px-8 py-4 rounded-2xl border border-blue-400/30 shadow-2xl hover:bg-blue-500/90 transition-all duration-300 hover:scale-105"
            >
              Start Your Project
            </button>
          </div>
        </div>
      </section>
    </FadeInWhenVisible>
  );
}
