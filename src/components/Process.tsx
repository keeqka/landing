"use client";
import { FadeInWhenVisible } from "./FadeInWhenVisible";

const processSteps = [
  {
    title: "Analysis",
    date: "Day 1–3",
    desc: "We study the idea, identify the target audience, and create the specifications.",
  },
  {
    title: "Design",
    date: "Week 1–2",
    desc: "We create prototypes, design UI/UX, and get approvals.",
  },
  {
    title: "Development",
    date: "Week 3–6",
    desc: "We write code, integrate APIs, and test.",
  },
  {
    title: "Launch",
    date: "Week 7",
    desc: "We publish the app and prepare marketing materials.",
  },
];

export function Process() {
  return (
    <FadeInWhenVisible>
      <section
        id="process"
        className="snap-start min-h-screen flex flex-col justify-center py-20 bg-transparent"
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-16 text-white md:hidden">
            Development process
          </h2>

          <div className="relative">
            {/* Вертикальная линия (desktop) */}
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 transform -translate-x-1/2">
              <div className="w-[2px] bg-white/20 h-full backdrop-blur-sm" />
            </div>

            {/* Вертикальная линия (mobile) */}
            <div className="md:hidden absolute top-0 bottom-0 left-4">
              <div className="w-[2px] bg-white/20 h-full backdrop-blur-sm" />
            </div>

            {processSteps.map((item, idx) => (
              <FadeInWhenVisible key={idx} delay={idx * 0.06}>
                <div className="mb-12 md:grid md:grid-cols-[1fr_56px_1fr] md:items-center flex items-start">
                  {/* Левая колонка для нечетных шагов (desktop) */}
                  <div className="hidden md:flex md:justify-end md:pr-4">
                    {idx % 2 === 1 && (
                      <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl max-w-sm">
                        <h3 className="text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <time className="block mb-2 text-sm text-gray-300">
                          {item.date}
                        </time>
                        <p className="text-base text-gray-200">{item.desc}</p>
                      </div>
                    )}
                  </div>

                  {/* Центральная колонка с точкой */}
                  <div className="flex items-center justify-center relative z-10">
                    <div className="w-8 h-8 bg-blue-500/80 backdrop-blur-xl rounded-full border-2 border-white/30 shadow-2xl" />
                  </div>

                  {/* Правая колонка для четных шагов (desktop) */}
                  <div className="hidden md:flex md:justify-start md:pl-4">
                    {idx % 2 === 0 && (
                      <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl max-w-sm">
                        <h3 className="text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <time className="block mb-2 text-sm text-gray-300">
                          {item.date}
                        </time>
                        <p className="text-base text-gray-200">{item.desc}</p>
                      </div>
                    )}
                  </div>

                  {/* Мобильная версия: карточка справа от точки */}
                  <div className="md:hidden flex-1 ml-6">
                    <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20 shadow-2xl w-full">
                      <h3 className="text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <time className="block mb-2 text-sm text-gray-300">
                        {item.date}
                      </time>
                      <p className="text-base text-gray-200">{item.desc}</p>
                    </div>
                  </div>
                </div>
              </FadeInWhenVisible>
            ))}
          </div>
        </div>
      </section>
    </FadeInWhenVisible>
  );
}
