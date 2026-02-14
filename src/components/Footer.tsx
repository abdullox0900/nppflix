import Image from "next/image";
import Link from "next/link";
import { FaPhoneAlt, FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

const navLeft = [
  { label: "О компании", href: "#" },
  { label: "Продукция", href: "#" },
  { label: "Услуги", href: "#" },
  { label: "Статьи", href: "#" },
  { label: "Контакты", href: "#" },
];

const navRight = [
  { label: "Вакансии", href: "#" },
  { label: "Медиа", href: "#" },
  { label: "Реквизиты", href: "#" },
  { label: "Служба поддержки", href: "#" },
  { label: "Пользовательское соглашение", href: "#" },
];

export default function Footer() {
  return (
    <footer className="w-full text-white">
      <div
        className="w-full bg-cover bg-center px-[10px] py-10 md:px-6 md:py-[60px]"
        style={{ backgroundImage: "url(/img/footer-bg-img.jpg)" }}
      >
        <div className="flex w-full flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-6">
           <div className="flex items-start gap-[50px]">
             <Image src="/img/logo.png" alt="Logo" width={400} height={86} />

            <div className="hidden md:flex mt-[10px]">
            <Image src="/img/arrow-img.png" alt="Arrow" width={100} height={50} />
          </div>
           </div>
            <div className="text-[20px] text-[#805B3C]">© 2021–2026 ООО НПП «Фликс»</div>
          </div>

          

          <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 md:w-auto md:gap-16">
            <nav className="flex flex-col gap-3">
              {navLeft.map((item) => (
                <Link key={item.label} href={item.href} className="text-[20px] text-white">
                  {item.label}
                </Link>
              ))}
            </nav>

            <nav className="flex flex-col gap-3">
              {navRight.map((item) => (
                <Link key={item.label} href={item.href} className="text-[20px] text-white">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <a href="tel:+74950080812" className="text-[20px] font-medium text-[#E65910]">+7 (495) 008 08 12</a>
            <a href="melto:info@nppflix.ru" className="text-[20px] text-[#E65910]">info@nppflix.ru</a>
            <div className="mt-2 flex items-center gap-3 text-[#E65910]">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#E65910]/40">
                <FaPhoneAlt size={16} />
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#E65910]/40">
                <FaWhatsapp size={18} />
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-[6px] border border-[#E65910]/40">
                <FaTelegramPlane size={18} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
