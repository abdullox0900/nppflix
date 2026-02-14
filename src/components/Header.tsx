"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Motion, spring } from "react-motion";

const navItems = [
  { label: "О КОМПАНИИ", href: "#" },
  { label: "ПРОДУКЦИЯ", href: "#" },
  { label: "УСЛУГИ", href: "#" },
  { label: "СТАТЬИ", href: "#" },
  { label: "КОНТАКТЫ", href: "#" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <header className="w-full bg-[#101010] text-white">
      <div className="mx-auto flex w-full flex-col gap-4 px-[10px] py-4 md:flex-row md:items-center md:gap-6 md:px-6 md:py-5">
        <div className="flex w-full items-center justify-between gap-4 md:w-auto md:justify-start">
          <Image
            src="/img/logo.png"
            alt="Logo"
            width={380}
            height={86}
            className="h-auto w-[240px] sm:w-[320px] md:w-auto"
            priority
          />

          <button
            type="button"
            aria-label="Menu"
            onClick={() => {
              setMenuVisible(true);
              setMenuOpen(true);
            }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 md:hidden"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M4 7H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M4 12H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M4 17H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="flex w-full flex-col gap-3 sm:gap-4 md:ml-auto md:flex-1 md:flex-row md:items-center md:justify-end md:gap-10">
          <div className="flex w-full flex-row items-center justify-end gap-4 text-right sm:w-auto sm:justify-start sm:gap-6 sm:text-left md:flex-row md:items-center md:gap-10">
            <span className="text-[14px] leading-none text-[#E65910] sm:text-[16px] md:text-[20px]">
              +7 (495) 008 08 12
            </span>
            <span className="text-[14px] leading-none text-[#E65910] sm:text-[16px] md:text-[20px]">
              info@nppflix.ru
            </span>
          </div>

          <div className="relative hidden w-full md:block md:max-w-[320px]">
            <input
              aria-label="Search"
              type="search"
              className="h-10 w-full rounded-full border border-[#E65910] bg-white/95 pr-11 pl-4 text-[16px] text-black outline-none"
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
              <Image
                src="/icons/search-icon.png"
                alt="Search"
                width={18}
                height={18}
              />
            </span>
          </div>
        </div>
      </div>

      <div className="hidden w-full md:block">
        <div className="flex w-full ml-auto max-w-6xl justify-end items-center gap-4 px-[10px] py-3 md:gap-6 md:px-6 md:py-[40px] md:pt-0">
          <Image src="/img/arrow-img.png" alt="Arrow" width={44} height={22} />

          <nav className="flex flex-1 items-center gap-6 overflow-x-auto md:justify-between">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="whitespace-nowrap text-[18px] font-medium leading-none text-[#FFFFFF] sm:text-[22px] md:text-[25px]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {menuVisible ? (
        <Motion
          defaultStyle={{ t: 0 }}
          style={{
            t: spring(menuOpen ? 1 : 0, { stiffness: 260, damping: 28 }),
          }}
          onRest={() => {
            if (!menuOpen) setMenuVisible(false);
          }}
        >
          {({ t }) => (
            <div className="fixed inset-0 z-50 md:hidden">
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="absolute inset-0 bg-black"
                style={{ opacity: 0.6 * t }}
              />

              <div
                className="absolute right-0 top-0 flex h-full w-[86%] max-w-[360px] flex-col gap-6 bg-[#101010] p-4"
                style={{ transform: `translate3d(${(1 - t) * 100}%, 0, 0)` }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[18px] font-medium">Menu</span>
                  <button
                    type="button"
                    aria-label="Close"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M6 6L18 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M18 6L6 18"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>

                <div className="relative w-full">
                  <input
                    aria-label="Search"
                    type="search"
                    className="h-10 w-full rounded-full border border-[#E65910] bg-white/95 pr-11 pl-4 text-[16px] text-black outline-none"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                    <Image
                      src="/icons/search-icon.png"
                      alt="Search"
                      width={18}
                      height={18}
                    />
                  </span>
                </div>

                <nav className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-[22px] font-medium leading-none text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          )}
        </Motion>
      ) : null}
    </header>
  );
}
