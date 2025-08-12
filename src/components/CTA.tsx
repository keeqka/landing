"use client";
import { FadeInWhenVisible } from "./FadeInWhenVisible";

export function CTA() {
  return (
    <FadeInWhenVisible>
      <section
        id="cta"
        className="snap-start min-h-screen flex flex-col justify-center py-20 text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6 md:hidden">
          Want to discuss your project?
        </h2>
        <p className="text-gray-300 mb-8">
          Leave your request and we'll get in touch shortly.
        </p>
        <a
          href="#"
          className="bg-blue-500/80 backdrop-blur-xl text-white px-8 py-4 rounded-2xl border border-blue-400/30 shadow-2xl hover:bg-blue-500/90 transition-all duration-300 hover:scale-105 block w-full max-w-md mx-auto text-lg"
        >
          Get in touch
        </a>
      </section>
    </FadeInWhenVisible>
  );
}
