"use client";

import Image from "next/image";

import Button from "@/components/Button";
import HeaderTitle from "@/components/HeaderTitle";
import { newsItems } from "@/data/news";
import { Motion, spring } from "react-motion";
import { useMemo, useState } from "react";

function chunk<T>(arr: T[], size: number) {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function mod(n: number, m: number) {
  return ((n % m) + m) % m;
}

function NewsCard({
  imageSrc,
  tag,
  date,
  title,
}: {
  imageSrc: string;
  tag: string;
  date: string;
  title: string;
}) {
  return (
    <article className="w-full overflow-hidden rounded-[12px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.04)]">
      <div className="relative h-[340px] w-full overflow-hidden">
        <Image src={imageSrc} alt={title} fill className="object-cover" />

        <div className="absolute left-5 top-5">
          <span className="inline-flex items-center rounded-[16px] border border-white/80 bg-black/20 px-4 py-1 text-[16px] font-medium text-white backdrop-blur">
            {tag}
          </span>
        </div>
      </div>

      <div className="px-5 py-5">
        <div className="text-[16px] leading-none text-black/90">{date}</div>
        <div className="mt-3 line-clamp-3 text-[20px] leading-snug text-[#E65910]">
          {title}
        </div>
      </div>
    </article>
  );
}

export default function NewsSection() {
  const pagesDesktop = useMemo(() => chunk(newsItems, 3), []);
  const pagesMobile = useMemo(() => chunk(newsItems, 1), []);

  const [page, setPage] = useState(0);

  const springConfig = useMemo(() => ({ stiffness: 220, damping: 26 }), []);

  const next = () => setPage((p) => mod(p + 1, pagesDesktop.length));
  const prev = () => setPage((p) => mod(p - 1, pagesDesktop.length));

  return (
    <section className="w-full bg-[#E8E8E8] px-[10px] pb-10 pt-10 md:px-6 md:py-[120px]">
      <HeaderTitle title={"НОВОСТИ"} />

      <div className="mt-10 overflow-hidden md:mt-[70px]">
        <Motion
          style={{ x: spring(page, springConfig) }}
          defaultStyle={{ x: 0 }}
        >
          {({ x }) => (
            <div
              className="flex w-full"
              style={{
                transform: `translate3d(${-x * 100}%, 0, 0)`,
              }}
            >
              {pagesDesktop.map((items, i) => (
                <div key={i} className="w-full shrink-0">
                  <div className="hidden grid-cols-3 gap-6 md:grid">
                    {items.map((n) => (
                      <NewsCard
                        key={n.id}
                        imageSrc={n.imageSrc}
                        tag={n.tag}
                        date={n.date}
                        title={n.title}
                      />
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:hidden">
                    {(pagesMobile[i] ?? pagesMobile[0]).map((n) => (
                      <NewsCard
                        key={n.id}
                        imageSrc={n.imageSrc}
                        tag={n.tag}
                        date={n.date}
                        title={n.title}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Motion>
      </div>

      <div className="mt-8 flex w-full items-center justify-between md:mt-[90px]">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Previous"
            onClick={prev}
            className="inline-flex h-10 w-10 items-center justify-center text-[#F1C8AE]"
          >
            <Image src="/icons/prev-icon.png" alt="Prev" width={28} height={28} />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={next}
            className="inline-flex h-10 w-10 items-center justify-center text-[#F1C8AE]"
          >
            <Image src="/icons/next-icon.png" alt="Next" width={28} height={28} />
          </button>
        </div>

        <Button variant="filled">Все новости</Button>
      </div>
    </section>
  );
}
