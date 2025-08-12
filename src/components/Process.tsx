"use client";
import { FadeInWhenVisible } from "./FadeInWhenVisible";

const processSteps = [
  {
    title: "Анализ",
    date: "День 1–3",
    desc: "Изучаем идею, определяем целевую аудиторию и формируем ТЗ.",
  },
  {
    title: "Дизайн",
    date: "Неделя 1–2",
    desc: "Создаём прототипы, отрисовываем UI/UX и согласовываем.",
  },
  {
    title: "Разработка",
    date: "Неделя 3–6",
    desc: "Пишем код, интегрируем API, тестируем.",
  },
  {
    title: "Запуск",
    date: "Неделя 7",
    desc: "Публикуем приложение и готовим материалы для продвижения.",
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
              <div className="w-[2px] bg-gray-700 h-full" />
            </div>

            {/* Вертикальная линия (mobile) */}
            <div className="md:hidden absolute top-0 bottom-0 left-4">
              <div className="w-[2px] bg-gray-700 h-full" />
            </div>

            {processSteps.map((item, idx) => (
              <FadeInWhenVisible key={idx} delay={idx * 0.06}>
                <div className="mb-12 md:grid md:grid-cols-[1fr_56px_1fr] md:items-center flex items-start">
                  {/* Левая колонка для нечетных шагов (desktop) */}
                  <div className="hidden md:flex md:justify-end md:pr-4">
                    {idx % 2 === 1 && (
                      <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 max-w-sm">
                        <h3 className="text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <time className="block mb-2 text-sm text-gray-400">
                          {item.date}
                        </time>
                        <p className="text-base text-gray-300">{item.desc}</p>
                      </div>
                    )}
                  </div>

                  {/* Центральная колонка с точкой */}
                  <div className="flex items-center justify-center relative z-10">
                    <div className="w-8 h-8 bg-blue-500 rounded-full border-4 border-gray-900 shadow-[0_6px_20px_rgba(59,130,246,0.12)]" />
                  </div>

                  {/* Правая колонка для четных шагов (desktop) */}
                  <div className="hidden md:flex md:justify-start md:pl-4">
                    {idx % 2 === 0 && (
                      <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 max-w-sm">
                        <h3 className="text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <time className="block mb-2 text-sm text-gray-400">
                          {item.date}
                        </time>
                        <p className="text-base text-gray-300">{item.desc}</p>
                      </div>
                    )}
                  </div>

                  {/* Мобильная версия: карточка справа от точки */}
                  <div className="md:hidden flex-1 ml-6">
                    <div className="bg-gray-900 p-6 rounded-xl shadow-lg border border-gray-800 w-full">
                      <h3 className="text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <time className="block mb-2 text-sm text-gray-400">
                        {item.date}
                      </time>
                      <p className="text-base text-gray-300">{item.desc}</p>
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
