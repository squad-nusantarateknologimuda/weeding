export interface ThemeCard {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  features: string[];
  images: string[];
  isNew?: boolean;
  whatsappNumber?: string;
  shopeeLink?: string;
}

export const themes: ThemeCard[] = [
  {
    id: "moonlight-elegance",
    name: "Moonlight Elegance",
    category: "New Release",
    description:
      "Tema elegan dengan nuansa romantis malam hari, cocok untuk pernikahan yang mewah dan berkelas.",
    price: 150000,
    features: [
      "Desain elegan dengan tema bulan",
      "Animasi halus dan menarik",
      "Fitur RSVP terintegrasi",
      "Gallery foto tidak terbatas",
      "Support musik latar",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    isNew: true,
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123456",
  },
  {
    id: "mistique-elegance",
    name: "Mistique Elegance",
    category: "New Release",
    description:
      "Tema misterius dan elegan dengan sentuhan modern, memberikan kesan eksklusif untuk pernikahan Anda.",
    price: 175000,
    features: [
      "Desain modern dan eksklusif",
      "Animasi premium",
      "Timeline acara interaktif",
      "Countdown timer",
      "Love story section",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    isNew: true,
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123457",
  },
  {
    id: "velura-noire",
    name: "Velura Noire",
    category: "New Release",
    description:
      "Tema hitam elegan dengan aksen emas, memberikan kesan mewah dan sophisticated.",
    price: 200000,
    features: [
      "Desain hitam premium",
      "Aksen emas elegan",
      "Fitur lengkap dan modern",
      "Responsive design",
      "Custom domain support",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    isNew: true,
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123458",
  },
  {
    id: "dhara-luminor",
    name: "Dhara Luminor",
    category: "New Release",
    description:
      "Tema cerah dengan nuansa hangat, memberikan kesan ceria dan bahagia.",
    price: 125000,
    features: [
      "Desain cerah dan ceria",
      "Warna-warna hangat",
      "Fitur standar lengkap",
      "Easy to customize",
      "Fast loading",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    isNew: true,
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123459",
  },
  {
    id: "rania-swarna-tale",
    name: "Rania Swarna Tale",
    category: "New Release",
    description:
      "Tema dengan inspirasi budaya tradisional dengan sentuhan modern.",
    price: 180000,
    features: [
      "Kombinasi tradisional dan modern",
      "Desain unik dan menarik",
      "Fitur lengkap",
      "Custom background music",
      "Digital gift registry",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    isNew: true,
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123460",
  },
  {
    id: "arunika-sriwijaya-eterna",
    name: "Arunika Sriwijaya Eterna",
    category: "New Release",
    description:
      "Tema dengan nuansa klasik dan elegan, cocok untuk pernikahan adat.",
    price: 190000,
    features: [
      "Desain klasik elegan",
      "Nuansa adat tradisional",
      "Fitur lengkap",
      "Custom template",
      "Priority support",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    isNew: true,
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123461",
  },
  {
    id: "lunar-voyage",
    name: "Lunar Voyage",
    category: "Aesthetic Theme",
    description:
      "Tema estetika dengan nuansa perjalanan bulan, romantis dan indah.",
    price: 140000,
    features: [
      "Desain estetika modern",
      "Animasi halus",
      "Fitur standar lengkap",
      "Gallery section",
      "RSVP form",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123462",
  },
  {
    id: "vintage-minang-charm",
    name: "Vintage Minang Charm",
    category: "Culture Theme",
    description:
      "Tema dengan inspirasi budaya Minangkabau yang kental, elegan dan berkarakter.",
    price: 160000,
    features: [
      "Desain budaya Minangkabau",
      "Elemen tradisional",
      "Fitur lengkap",
      "Custom color scheme",
      "Cultural elements",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123463",
  },
  {
    id: "blooming-spring",
    name: "Blooming Spring",
    category: "Aesthetic Theme",
    description:
      "Tema dengan nuansa musim semi, penuh bunga dan warna-warni indah.",
    price: 135000,
    features: [
      "Desain bunga yang indah",
      "Warna-warna cerah",
      "Fitur standar lengkap",
      "Seasonal theme",
      "Photo gallery",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123464",
  },
  {
    id: "minimalist-pure",
    name: "Minimalist Pure",
    category: "Minimalist Theme",
    description:
      "Tema minimalis dengan desain bersih dan sederhana, namun tetap elegan.",
    price: 110000,
    features: [
      "Desain minimalis modern",
      "Clean dan simple",
      "Fast loading",
      "Easy customization",
      "Standard features",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123465",
  },
  {
    id: "royal-golden",
    name: "Royal Golden",
    category: "Majestic Full Theme",
    description:
      "Tema mewah dengan sentuhan emas, memberikan kesan royal dan eksklusif.",
    price: 250000,
    features: [
      "Desain royal premium",
      "Aksen emas mewah",
      "Fitur premium lengkap",
      "Custom design support",
      "Priority customer service",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123466",
  },
  {
    id: "ocean-breeze",
    name: "Ocean Breeze",
    category: "Aesthetic Theme",
    description:
      "Tema dengan nuansa pantai dan laut, memberikan kesan fresh dan tenang.",
    price: 145000,
    features: [
      "Desain tema laut",
      "Nuansa fresh dan tenang",
      "Fitur lengkap",
      "Water theme elements",
      "Smooth animations",
    ],
    images: ["/assets/images/logo/wedesign.png"],
    whatsappNumber: "6281234567890",
    shopeeLink: "https://shopee.co.id/product/123467",
  },
];
