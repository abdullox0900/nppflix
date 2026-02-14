"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Motion, spring } from "react-motion";

type Slide = {
  id: string;
  titleLines: string[];
  imageSrc: string;
};

const slides: Slide[] = [
  {
    id: "s1",
    titleLines: ["УНИКАЛЬНЫЕ", "ТЕХНОЛОГИИ", "ПРОИЗВОДСТВА"],
    imageSrc: "/img/hero-content-img.png",
  },
  {
    id: "s2",
    titleLines: ["УНИКАЛЬНЫЕ", "ТЕХНОЛОГИИ", "ПРОДУКЦИИ"],
    imageSrc: "/img/hero-content-img.png",
  },
  {
    id: "s3",
    titleLines: ["УНИКАЛЬНЫЕ", "ТЕХНОЛОГИИ", "СЕРВИСА"],
    imageSrc: "/img/hero-content-img.png",
  },
];

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const springConfig = useMemo(() => ({ stiffness: 180, damping: 22 }), []);

  const goPrev = () => setIndex((i) => mod(i - 1, slides.length));
  const goNext = () => setIndex((i) => mod(i + 1, slides.length));

  return (
    <section className="relative w-full overflow-hidden">
      <div className="relative flex h-[560px] w-full items-center justify-center sm:h-[640px] md:h-[700px]">
        <Image
          src="/img/hero-bg.png"
          alt="Hero background"
          fill
          priority
          className="object-cover"
        />
        <div className="relative mx-auto flex h-full w-full flex-col items-center justify-between gap-8 px-[10px] py-10 sm:gap-10 md:flex-row md:items-center md:px-6 md:py-14">
          <div className="flex w-full flex-col md:flex-1">
            <Motion
              key={slide.id}
              defaultStyle={{ opacity: 0, x: -24 }}
              style={{
                opacity: spring(1, springConfig),
                x: spring(0, springConfig),
              }}
            >
              {({ opacity, x }) => (
                <div
                  style={{
                    opacity,
                    transform: `translate3d(${x}px, 0, 0)`,
                  }}
                >
                  <h1 className="select-none text-[34px] font-medium leading-[1.05] tracking-wide text-[#E65910] sm:text-[44px] md:text-[52px]">
                    {slide.titleLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h1>
                </div>
              )}
            </Motion>

            <div className="mt-10 hidden items-center gap-5 md:flex absolute bottom-[70px]">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous"
                className="inline-flex h-[28px] w-[34px] items-center justify-center"
              >
                <Image
                  src="/icons/prev-icon.png"
                  alt="Prev"
                  width={28}
                  height={34}
                />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next"
                className="inline-flex h-[28px] w-[34px] items-center justify-center"
              >
                <Image
                  src="/icons/next-icon.png"
                  alt="Next"
                  width={28}
                  height={34}
                />
              </button>
            </div>
          </div>

          <div className="flex w-full flex-none justify-center md:flex-1">
            <Motion
              key={slide.id + "-img"}
              defaultStyle={{ opacity: 0, x: 24 }}
              style={{
                opacity: spring(1, springConfig),
                x: spring(0, springConfig),
              }}
            >
              {({ opacity, x }) => (
                <div
                  style={{
                    opacity,
                    transform: `translate3d(${x}px, 0, 0)`,
                  }}
                  className="relative h-[260px] w-full max-w-[420px] sm:h-[360px] sm:max-w-[520px] md:h-[510px] md:w-[690px] md:max-w-none"
                >
                  <Image
                    src={slide.imageSrc}
                    alt="Hero content"
                    fill
                    className="object-contain"
                  />
                </div>
              )}
            </Motion>
          </div>

          <div className="flex items-center justify-center gap-5 pb-2 md:hidden">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous"
              className="inline-flex h-[28px] w-[34px] items-center justify-center"
            >
              <Image
                src="/icons/prev-icon.png"
                alt="Prev"
                width={28}
                height={34}
              />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next"
              className="inline-flex h-[28px] w-[34px] items-center justify-center"
            >
              <Image
                src="/icons/next-icon.png"
                alt="Next"
                width={28}
                height={34}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
