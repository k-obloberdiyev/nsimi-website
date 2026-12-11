export interface NavLink {
  label: string;
  path: string;
  pageId?: number;
}

export const navLinks: NavLink[] = [
  { label: "Boş sahifa", path: "/" },
  { label: "Biz haqimizda", path: "/biz-haqimizda", pageId: 5 },
  { label: "Aloqa", path: "/aloqa", pageId: 8 },
];

export const siteContactInfo = {
  schoolName: "Navoiy şahar 1-son ixtisoslaştirilgan maktab-internati",
  organization: "Prezident taʼlim muassasalari agentligi tizimidagi Navoiy şahar 1-son ixtisoslaştirilgan maktab-internati",
  address: "51-uy, Navoiy köçasi, Navoiy şahri, Özbekiston",
  email: "suxrobnavoiyinf@gmail.com",
  phone: "+998-79-224-02-11",
  telegram: "https://t.me/navoiy_shahar_IMI",
  workingHours: "Duşanba - Şanba: 08:00 - 18:00",
};

export const aboutPageData = {
  title: "Biz kimmiz?",
  goalTitle: "Bizning maqsadimiz",
  goalDescription: "Özbekistonga kelajagi uçun öz hissasini qöşadigan va foydasi tegadiga yaxşi öquvçi yoşlar yetkazib beriş.",
  goalImage: "/images/school-building.jpg",
  methodTitle: "Biz bilan boşqaça",
  methodDescription: "Navoiy şahar 1-son ixtisoslaştirilgan maktab-internati butun Özbekistonda özining aʼlo bilimli öquvçilar yetiştirib berişi bilan nom qozongan. Bizning maktabimizda tajribali va fidoyi öqituvçilar ilğor metodlar bilan dars berişadi.",
  directionsTitle: "Yönalişlar",
  directionsDescription: "Hozirda maktabimizda quyidagi 2 turdagi yönalişlar mavjud:",
  directions: [
    { name: "Aniq fanlar", subjects: "Matematika, Fizika, Ingliz tili" },
    { name: "Tabiiy fanlar", subjects: "Kimyo, Biologiya, Ingliz tili" },
  ],
};
