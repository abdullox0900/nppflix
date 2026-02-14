import Image from "next/image";
import React from "react";

type HeaderTitleProps = {
  title: string;
  className?: string;
};

export default function HeaderTitle({ title, className }: HeaderTitleProps) {
  const lines = title.split("\n").filter(Boolean);

  return (
    <div className={`flex w-full items-end gap-[50px] sm:gap-[70px] md:gap-[141px]  ${className ?? ""}`}> 
      <h2 className="text-[30px] font-semibold leading-[1.05] tracking-wide text-black sm:text-[56px] md:text-[75px]">
        {lines.map((line, idx) => (
          <span key={`${line}-${idx}`} className="block">
            {line}
          </span>
        ))}
      </h2>

      <div className="mb-[10px] sm:mb-[20px] md:mb-[10px]">
        <Image src="/img/arrow-img.png" className="md:w-[110px] sm:w-[70px] w-[50px]" alt="Arrow" width={110} height={52} />
      </div>
    </div>
  );
}
