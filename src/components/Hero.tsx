"use client";
import { FadeInWhenVisible } from "./FadeInWhenVisible";

export function Hero() {
  return (
    <FadeInWhenVisible>
      <header id="hero" className="relative min-h-screen flex flex-col justify-center items-center px-6 text-center pt-16">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Creating mobile apps <br /> that users love
        </h1>
        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl">
          From idea to launch — full cycle of app development for iOS and
          Android. Fast, high-quality, cost-efficient.
        </p>
        <a
          href="#features"
          className="bg-blue-500 text-white px-8 py-4 rounded-full text-lg hover:bg-blue-600 transition"
        >
          Discuss the project
        </a>
      </header>
    </FadeInWhenVisible>
  );
}
