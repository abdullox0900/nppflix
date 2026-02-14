export type Service = {
  id: string;
  title: string;
  imageSrc: string;
};

export const services: Service[] = [
  {
    id: "s1",
    title: "Разработка ВЧ/СВЧ устройств",
    imageSrc: "/img/our-services-img-1.png",
  },
  {
    id: "s2",
    title: "Обработка керамики",
    imageSrc: "/img/our-services-img-2.png",
  },
  {
    id: "s3",
    title: "Металлообработка",
    imageSrc: "/img/our-services-img-3.png",
  },
  {
    id: "s4",
    title: "Лазерная обработка\nматериалов",
    imageSrc: "/img/our-services-img-4.png",
  },
];
