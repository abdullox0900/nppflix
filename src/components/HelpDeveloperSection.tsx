import Button from "@/components/Button";
import HeaderTitle from "@/components/HeaderTitle";
import { helpDeveloperColumns } from "@/data/helpDeveloper";

export default function HelpDeveloperSection() {
  return (
    <section className="w-full bg-white px-[10px] pb-10 pt-10 md:px-6 md:pb-14 md:pt-[132px]">
      <HeaderTitle title={"В ПОМОЩЬ\nРАЗРАБОТЧИКУ"} />

      <div className="mt-10 grid grid-cols-1 items-stretch gap-10 md:mt-[70px] md:grid-cols-3 md:gap-14">
        {helpDeveloperColumns.map((col) => (
          <div key={col.id} className="flex h-full w-full flex-col">
            <h3 className="text-[18px] font-medium leading-snug text-black sm:text-[20px] md:text-[32px]">
              {col.title.split("\n").map((line, idx) => (
                <div key={`${col.id}-t-${idx}`}>{line}</div>
              ))}
            </h3>

            <div className="mt-[50px] flex flex-1 flex-col gap-6">
              {col.posts.map((post) => (
                <article key={`${col.id}-${post.id}`} className="flex gap-3">
                  <div className="pt-[10px] text-[34px] text-[#F1C8AE]">›</div>

                  <div className="flex-1">
                    <div className="text-[16px] leading-none text-black/90">
                      {post.date}
                    </div>
                    <div className="mt-2 line-clamp-3 text-[20px] leading-snug text-[#E65910]">
                      {post.title}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-auto flex justify-center pt-10 md:pt-[70px]">
              <Button variant="filled" className="px-8 py-3">
                {col.buttonLabel}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
