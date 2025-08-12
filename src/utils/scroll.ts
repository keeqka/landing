export const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

// Функция для прокрутки к следующей секции
export const scrollToNextSection = () => {
  const sections = ["hero", "features", "process", "portfolio", "testimonials", "cta"];
  const currentScrollPosition = window.scrollY;
  const windowHeight = window.innerHeight;
  
  // Находим текущую секцию
  let currentSectionIndex = 0;
  for (let i = 0; i < sections.length; i++) {
    const section = document.getElementById(sections[i]);
    if (section) {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      
      if (currentScrollPosition >= sectionTop && currentScrollPosition < sectionBottom) {
        currentSectionIndex = i;
        break;
      }
    }
  }
  
  // Прокручиваем к следующей секции
  const nextSectionIndex = Math.min(currentSectionIndex + 1, sections.length - 1);
  const nextSection = document.getElementById(sections[nextSectionIndex]);
  
  if (nextSection) {
    nextSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

// Функция для прокрутки к предыдущей секции
export const scrollToPrevSection = () => {
  const sections = ["hero", "features", "process", "portfolio", "testimonials", "cta"];
  const currentScrollPosition = window.scrollY;
  
  // Находим текущую секцию
  let currentSectionIndex = 0;
  for (let i = 0; i < sections.length; i++) {
    const section = document.getElementById(sections[i]);
    if (section) {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      
      if (currentScrollPosition >= sectionTop && currentScrollPosition < sectionBottom) {
        currentSectionIndex = i;
        break;
      }
    }
  }
  
  // Прокручиваем к предыдущей секции
  const prevSectionIndex = Math.max(currentSectionIndex - 1, 0);
  const prevSection = document.getElementById(sections[prevSectionIndex]);
  
  if (prevSection) {
    prevSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};
