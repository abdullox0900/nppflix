import Button from "@/components/Button";

export default function CtaSection() {
  return (
    <section className="w-full bg-[#101010] mt-[120px]">
      <div
        className="flex w-full flex-col items-start justify-between gap-6 overflow-hidden rounded-[2px] bg-cover bg-center px-5 py-7 text-white sm:flex-row sm:items-center md:py-[155px]"
        style={{ backgroundImage: "url(/img/bg-fon.png)" }}
      >
        <div className="max-w-[680px] text-[18px] leading-snug sm:text-[39px]">
          Интересует <span className="text-[#E65910]">индивидуальное решение</span>
          <br />
          по Вашему ТЗ?
        </div>

        <Button variant="filled" className="rounded-[10px] px-6 py-3 text-[16px]">
          Оставить заявку
        </Button>
      </div>
    </section>
  );
}
