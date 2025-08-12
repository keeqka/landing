"use client";
import { FadeInWhenVisible } from "./FadeInWhenVisible";
import { scrollToSection } from "../utils/scroll";

const features = [
  {
    title: "Full cycle",
    text: "From idea to publishing on App Store & Google Play.",
  },
  {
    title: "Modern stack",
    text: "React Native, Swift, Kotlin, and cutting-edge tools.",
  },
  {
    title: "Support",
    text: "We stay with you after launch and keep your app updated.",
  },
];

export function Features() {
  return (
    <FadeInWhenVisible>
      <section
        id="features"
        className="snap-start min-h-screen flex flex-col justify-center py-20 bg-transparent"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 md:hidden">Why choose us</h2>
          <div className="grid gap-8 md:grid-cols-3 mb-12">
            {features.map((feature, i) => (
              <div
                key={i}
                className="p-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 hover:scale-105"
              >
                <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-300">{feature.text}</p>
              </div>
            ))}
          </div>
          
          {/* Навигационные кнопки */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => scrollToSection("process")}
              className="bg-white/10 backdrop-blur-xl text-white px-6 py-3 rounded-2xl border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              View Process →
            </button>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="bg-blue-500/80 backdrop-blur-xl text-white px-6 py-3 rounded-2xl border border-blue-400/30 shadow-2xl hover:bg-blue-500/90 transition-all duration-300 hover:scale-105"
            >
              See Our Work
            </button>
          </div>
        </div>
      </section>
    </FadeInWhenVisible>
  );
}
