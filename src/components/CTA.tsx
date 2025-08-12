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
        <p className="text-gray-400 mb-8">
          Leave your request and we'll get in touch shortly.
        </p>
        <a
          href="#"
          className="bg-blue-500 text-white px-8 py-4 rounded-full text-lg hover:bg-blue-600 transition"
        >
          Get in touch
        </a>
      </section>
    </FadeInWhenVisible>
  );
}
