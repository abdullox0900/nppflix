import Image from "next/image";

import Button from "@/components/Button";
import HeaderTitle from "@/components/HeaderTitle";
import { services } from "@/data/services";

export default function OurServicesSection() {
  return (
    <section className="w-full bg-white px-[10px] pb-10 pt-10 md:px-6 md:pb-14 md:pt-[132px]">
      <HeaderTitle title={"НАШИ\nУСЛУГИ"} />

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 md:mt-[70px] md:grid-cols-4 md:gap-10">
        {services.map((s) => (
          <article key={s.id} className="w-full">
            <div className="relative h-[160px] w-full overflow-hidden rounded-t-[15px] sm:h-[180px] md:h-[220px]">
              <Image
                src={s.imageSrc}
                alt={s.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="mt-5 text-[16px] leading-snug text-black sm:text-[18px]">
              {s.title.split("\n").map((line, idx) => (
                <div key={`${s.id}-${idx}`}>{line}</div>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex w-full justify-end md:mt-[80px]">
        <Button variant="filled">Все услуги</Button>
      </div>
    </section>
  );
}
