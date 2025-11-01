export const footerLinks = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [   // ✅ add this key
      { label: "Email", href: "mailto:john.doe@example.com" },
      { label: "Phone", href: "tel:+15551234567" },
      { label: "Address", href: "https://goo.gl/maps/example" },
    ],
  },
];
;

export const cardsData = [
  {
    id: 1,
    img: "/pac.png",
    name: "Pink salt",
    description:
      "Lorem ipsum dolor sit amet ipsu sit amet ipsum dolor sit amet.",
    aosDelay: "100",
  },
  {
    id: 2,
    img: "/pac.png",
    name: "Pink salt",
    description:
      "Lorem ipsum dolor sit amet ipsum psum dolor sit amet.",
    aosDelay: "300",
  },
  {
    id: 3,
    img: "/pac.png",
    name: "Pink salt",
    description:
      "Lorem ipsum dolor sit amet ipsum dolm dolor sit amet.",
    aosDelay: "500",
  },
   {
    id: 4,
    img: "/pac.png",
    name: "Pink salt",
    description:
      "Lorem ipsum dolor sit amet ipsum dolm dolor sit amet.",
    aosDelay: "500",
  },
];


export interface CardItem {
  id: number;
  img: string;
  name: string;
  description: string;
  aosDelay: string;
}



// data/testimonialData.ts
export interface Testimonial {
  id: number;
  name: string;
  testimonial: string;
  img: string; // path inside /public
}

export const testimonialData: Testimonial[] = [
  {
    id: 1,
    name: "Arhan Khan",
    testimonial:
      "Pink Salt ne meri cooking ka taste hi badal diya — natural aur pure!",
    img: "/boy1.png",
  },
  {
    id: 2,
    name: "Salar Shah",
    testimonial:
      "Bahut achha product — packaging aur quality dono first class.",
    img: "/boy3.png",
  },
  {
    id: 3,
    name: "Tania",
    testimonial:
      "Rozana use karne layak pink salt. Sab ko recommend karungi.",
    img: "/girl.png",
  },
];

export interface Blog {
  id: number;
  title: string;
  description: string;
  image: string;
  href: string;
}

export const blogs: Blog[] = [
  {
    id: 1,
    title: "The Ultimate Guide to Grilling",
    description: "Learn the secrets of perfectly grilled meals every time.",
    image: "/blog1.png",
    href: "/blogs/grilling-guide",
  },
  {
    id: 2,
    title: "5 Healthy Burger Recipes",
    description: "Delicious and healthy burger recipes that satisfy your cravings.",
    image: "/blog2.png",
    href: "/blogs/healthy-burgers",
  },
  {
    id: 3,
    title: "Mastering the Art of Sauces",
    description: "Step-by-step guide to making sauces that elevate your meals.",
    image: "/blog3.png",
    href: "/blogs/sauces-masterclass",
  },
];
