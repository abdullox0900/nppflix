import HeaderTitle from "@/components/HeaderTitle";

type CompetenciesSectionProps = {
  title?: string;
  leftItems?: string[];
  rightItems?: string[];
};

export default function CompetenciesSection({
  title = "НАШИ\nКОМПЕТЕНЦИИ",
  leftItems = [
    "СВЧ фильтры",
    "СВЧ устройства",
    "Мультиплексоры на керамических резонаторах",
    "Конверторы частот",
  ],
  rightItems = [
    "Автоматизация производственного оборудования",
    "Автоматизация измерений и испытаний",
    "Опытное производство",
    "Серийное производство",
  ],
}: CompetenciesSectionProps) {
  return (
    <section className="w-full bg-white px-[10px] py-10 md:px-6 md:pt-[132px]">
      <HeaderTitle title={title} />

      <div className="mt-10 grid grid-cols-1 gap-10 md:mt-[70px] md:grid-cols-2 md:gap-20">
        <ul className="space-y-6 text-[#E65910]">
          {leftItems.map((item) => (
            <li key={item} className="flex gap-3 text-[18px] leading-snug sm:text-[32px]">
              <span className="mt-[22px] h-[3px] w-4 shrink-0 bg-[#E65910]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <ul className="space-y-6 text-[#E65910]">
          {rightItems.map((item) => (
            <li key={item} className="flex gap-3 text-[18px] leading-snug sm:text-[32px]">
              <span className="mt-[22px] h-[3px] w-4 shrink-0 bg-[#E65910]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
