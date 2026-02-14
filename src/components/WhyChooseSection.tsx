"use client";

import Image from "next/image";
import { Motion, spring } from "react-motion";
import { useEffect, useMemo, useState } from "react";

export default function WhyChooseSection() {
  const [animate, setAnimate] = useState(false);
  const springConfig = useMemo(() => ({ stiffness: 120, damping: 18 }), []);

  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 120);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="w-full bg-[#E8E8E8] px-[10px] py-10 md:px-6 md:py-[80px]">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="w-full rounded-[10px] bg-[#E65910] p-4 text-white md:p-5">
          <h2 className="text-[34px] font-semibold leading-[1.05] tracking-wide sm:text-[44px] md:text-[75px]">
            ПОЧЕМУ НАС
            <br />
            ВЫБИРАЮТ
          </h2>
        </div>

        <div className="relative h-[200px] w-full overflow-hidden rounded-[10px]">
          <Image
            src="/img/why-choose-img-1.png"
            alt="Why choose us"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 min-h-[200px]">
        <div className="w-full rounded-[10px] bg-[#E65910] p-4 text-white md:p-4">
          <div className="text-[14px] leading-relaxed sm:text-[13px] md:text-[16px]">
            Индивидуальные решения под ваши технические требования
            <br />
            <br />
            Мы разрабатываем и изготавливаем СВЧ-фильтры,
            мультиплексоры, селекторы и RF-модули второго поколения.
            <br />
            Задача-наша возможность от точной настройки рабочих
            характеристик — от прототипа до серийного производства.
          </div>
        </div>

        <div className="relative h-[215px] w-full overflow-hidden rounded-[10px]">
          <Image
            src="/img/why-choose-img-2.png"
            alt="Technology"
            fill
            className="object-cover"
          />
        </div>

        <div className="w-full rounded-[10px] bg-[#E65910] p-4 text-white md:p-4">
          <div className="text-[14px] leading-relaxed sm:text-[13px] md:text-[16px]">
            Передовые технологии проектирования и производства
            <br />
            <br />
            Мы используем современные схемотехнические,
            конструктивные и технологические решения, включая
            монолитные керамические фильтры, толстопленочные
            технологии и лазерную герметизацию, для обеспечения высокой
            надежности и стабильности характеристик ваших устройств.
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="relative h-[200px] w-full overflow-hidden rounded-[10px]">
          <Image
            src="/img/why-choose-img-3.png"
            alt="Production"
            fill
            className="object-cover"
          />
        </div>

        <div className="w-full rounded-[10px] bg-[#E65910] p-4 text-white md:p-4">
          <div className="text-[14px] leading-relaxed sm:text-[13px] md:text-[16px]">
            Гибкий подход и минимальные сроки
            <br />
            <br />
            Готовы выполнить индивидуальные заказы, включая единичные
            образцы, с быстрым расчетом стоимости и подготовкой
            коммерческого предложения, что выгодно отличает нас от
            крупных стандартных производителей.
          </div>
        </div>

        <div className="relative h-[200px] w-full overflow-hidden rounded-[10px]">
          <Image
            src="/img/why-choose-img-4.png"
            alt="Lab"
            fill
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-10 w-full">
        <div className="w-full py-10">
          <div className="grid w-full grid-cols-2 gap-y-10 md:grid-cols-4">
            <div className="flex flex-col items-center text-center">
              <Motion
                defaultStyle={{ n: 0 }}
                style={{ n: spring(animate ? 7 : 0, springConfig) }}
              >
                {({ n }) => (
                  <div className="text-[44px] font-semibold leading-none text-black md:text-[75px]">
                    {Math.round(n)} лет
                  </div>
                )}
              </Motion>
              <div className="mt-3 text-[14px] leading-snug text-[#101010] md:text-[20px]">
                успешной работы с 2018 г.
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <Motion
                defaultStyle={{ n: 0 }}
                style={{ n: spring(animate ? 1017 : 0, springConfig) }}
              >
                {({ n }) => (
                  <div className="text-[44px] font-semibold leading-none text-black md:text-[75px]">
                    {Math.round(n)}+
                  </div>
                )}
              </Motion>
              <div className="mt-3 text-[14px] leading-snug text-[#101010] md:text-[20px]">
                разработанных устройств
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <Motion
                defaultStyle={{ n: 0 }}
                style={{ n: spring(animate ? 156 : 0, springConfig) }}
              >
                {({ n }) => (
                  <div className="text-[44px] font-semibold leading-none text-black md:text-[75px]">
                    {Math.round(n)}+
                  </div>
                )}
              </Motion>
              <div className="mt-3 text-[14px] leading-snug text-[#101010] md:text-[20px]">
                довольных клиентов
              </div>
            </div>

            <div className="flex flex-col items-center text-center">
              <Motion
                defaultStyle={{ n: 0 }}
                style={{ n: spring(animate ? 14 : 0, springConfig) }}
              >
                {({ n }) => (
                  <div className="text-[44px] font-semibold leading-none text-black md:text-[75px]">
                    {Math.round(n)}
                  </div>
                )}
              </Motion>
              <div className="mt-3 text-[14px] leading-snug text-[#101010] md:text-[20px]">
                технологических патентов
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
