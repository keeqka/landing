"use client";
import {
  Navigation,
  Hero,
  Features,
  Process,
  Portfolio,
  Testimonials,
  CTA,
  Footer,
} from "../components";

export default function Home() {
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
      <Navigation />
      <Hero />
      <Features />
      <Process />
      <Portfolio />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
