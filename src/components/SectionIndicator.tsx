"use client";
import { useState, useEffect } from "react";

const sections = [
  { id: "features" },
  { id: "process" },
  { id: "portfolio" },
  { id: "testimonials" },
  { id: "cta" },
];

export function SectionIndicator() {
  const [currentTitle, setCurrentTitle] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
 
            // Если это Hero секция, скрываем индикатор
            if (sectionId === "hero") {
              setIsVisible(false);
              return;
            }
 
            // Для остальных секций показываем индикатор
            const titleElement = entry.target.querySelector("h2");
            if (titleElement) {
              const title = titleElement.textContent?.trim() || "";
              console.log(
                `Intersecting section: ${sectionId}, Title: ${title}`
              );
              setCurrentTitle(title);
              setIsVisible(true);
            }
          }
        });
      },
      {
        threshold: 0.5,
        rootMargin: "-20% 0px -20% 0px",
      }
    );

    // Наблюдаем за Hero секцией
    const heroSection = document.getElementById("hero");
    if (heroSection) {
      observer.observe(heroSection);
    }

    // Наблюдаем за всеми остальными секциями
    sections.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      if (heroSection) {
        observer.unobserve(heroSection);
      }
      sections.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  // Скрываем индикатор, если мы на главной странице или на мобилке
  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed left-8 top-1/2 transform -translate-y-1/2 z-40 hidden md:block">
      <div className="text-white text-8xl font-bold tracking-tight opacity-20 whitespace-nowrap">
        {currentTitle}
      </div>
    </div>
  );
}
