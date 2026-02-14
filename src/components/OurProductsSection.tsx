import Image from "next/image";

import Button from "@/components/Button";
import HeaderTitle from "@/components/HeaderTitle";
import { products } from "@/data/products";

export default function OurProductsSection() {
  return (
    <section className="w-full bg-white px-[10px] pb-10 pt-10 md:px-6 md:pb-14 md:pt-[132px]">
      <HeaderTitle title={"НАША\nПРОДУКЦИЯ"} />

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6 md:mt-[70px] md:grid-cols-4 md:gap-x-10 md:gap-y-14">
        {products.map((p) => (
          <article key={p.id} className="w-full">
            <div className="relative mx-auto h-[120px] w-full max-w-[200px] sm:h-[140px] sm:max-w-[220px] md:h-[200px] md:max-w-none">
              <Image src={p.imageSrc} alt={p.title} fill className="object-contain" />
            </div>

            <div className="mt-4 rounded-b-[15px] border-b border-l border-l-[#F4D4B4] border-b-[#F4D4B4] bg-[#F2F2F2] px-3 py-3 text-[12px] leading-snug text-black sm:text-[14px] md:px-4 md:py-4 md:text-[20px]">
              {p.title.split("\n").map((line, idx) => (
                <div key={`${p.id}-${idx}`}>{line}</div>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex w-full flex-col items-stretch justify-end gap-4 sm:flex-row sm:items-center sm:gap-5 md:mt-[80px]">
        <Button variant="outline" className="w-full sm:w-auto">
          Поиск по фильтрам
        </Button>
        <Button variant="filled" className="w-full sm:w-auto">
          Весь каталог
        </Button>
      </div>
    </section>
  );
}
