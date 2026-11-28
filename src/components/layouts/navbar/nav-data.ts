export interface NavChildItem {
  title: string;
  href: string;
  titleBn?: string;
}

export interface NavSubCategory {
  id: string;
  name: string;
  nameBn?: string;
  href: string;
  items: NavChildItem[];
}

export interface NavCategoryItem {
  id: string;
  name: string;
  nameBn: string;
  href: string;
  subCategories: NavSubCategory[];
}

export const NAV_CATEGORIES: NavCategoryItem[] = [
  // 1. BATH & GROOMING
  {
    id: "bath-grooming",
    name: "Bath & Grooming",
    nameBn: "গোসল ও গ্রুমিং",
    href: "/products?category=newborn-bath-gear",
    subCategories: [
      {
        id: "newborn-bath-gear",
        name: "Newborn Bath Gear",
        nameBn: "নবজাতকের গোসল গিয়ার",
        href: "/products?category=newborn-bath-gear",
        items: [
          { title: "Foldable Baby Bathtubs", href: "/products?category=newborn-bath-gear&search=bathtub" },
          { title: "Floating Bath Support Cushions", href: "/products?category=newborn-bath-gear&search=bath+cushion" },
          { title: "Digital Bath Water Thermometers", href: "/products?category=newborn-bath-gear&search=water+thermometer" },
          { title: "Tear-Free Hair Rinse Cups", href: "/products?category=newborn-bath-gear&search=rinse+cup" },
          { title: "Baby Bath Kneeling & Elbow Pads", href: "/products?category=newborn-bath-gear&search=bath+pad" },
        ],
      },
      {
        id: "nail-grooming-care",
        name: "Nail & Grooming Care",
        nameBn: "নেইল ও গ্রুমিং কেয়ার",
        href: "/products?category=nail-grooming-care",
        items: [
          { title: "Electric Baby Nail Trimmers", href: "/products?category=nail-grooming-care&search=nail+trimmer" },
          { title: "Replacement Grinding Pads", href: "/products?category=nail-grooming-care&search=grinding+pad" },
          { title: "Electric Nasal Aspirators", href: "/products?category=nail-grooming-care&search=nasal+aspirator" },
          { title: "Visual Ear & Nose Cleaners", href: "/products?category=nail-grooming-care&search=ear+cleaner" },
          { title: "Complete Newborn Grooming Kits", href: "/products?category=nail-grooming-care&search=grooming+kit" },
        ],
      },
    ],
  },

  // 2. SLEEP & WINTER CARE
  {
    id: "sleep-winter",
    name: "Sleep & Winter Care",
    nameBn: "ঘুম ও শীতের সুরক্ষা",
    href: "/products?category=head-support-sleep",
    subCategories: [
      {
        id: "head-support-sleep",
        name: "Head Support & Sleep",
        nameBn: "মাথার সুরক্ষা ও ঘুম",
        href: "/products?category=head-support-sleep",
        items: [
          { title: "Anti-Flat Head Shaping Pillows", href: "/products?category=head-support-sleep&search=head+shaping+pillow" },
          { title: "Ergonomic Newborn Loungers", href: "/products?category=head-support-sleep&search=lounger" },
          { title: "Anti-Roll Side Sleep Positioners", href: "/products?category=head-support-sleep&search=sleep+positioner" },
          { title: "Breathable Swaddle Wraps", href: "/products?category=head-support-sleep&search=swaddle" },
          { title: "White Noise & Soothing Night Lights", href: "/products?category=head-support-sleep&search=night+light" },
        ],
      },
      {
        id: "winter-warmth-care",
        name: "Winter & Warmth Care",
        nameBn: "শীতের সুরক্ষা ও ওয়ার্মথ",
        href: "/products?category=winter-warmth-care",
        items: [
          { title: "Wearable Baby Sleeping Bags", href: "/products?category=winter-warmth-care&search=sleeping+bag" },
          { title: "Thermal Fleece Stroller Footmuffs", href: "/products?category=winter-warmth-care&search=footmuff" },
          { title: "USB Baby Wipe Warmers", href: "/products?category=winter-warmth-care&search=wipe+warmer" },
          { title: "Windproof Stroller Winter Covers", href: "/products?category=winter-warmth-care&search=stroller+cover" },
          { title: "Cozy Newborn Hooded Wraps", href: "/products?category=winter-warmth-care&search=hooded+wrap" },
        ],
      },
    ],
  },

  // 3. FEEDING & HEALTH
  {
    id: "feeding-health",
    name: "Feeding & Health",
    nameBn: "ফিডিং ও হেলথ কেয়ার",
    href: "/products?category=feeding-nursing",
    subCategories: [
      {
        id: "feeding-nursing",
        name: "Feeding & Nursing",
        nameBn: "ফিডিং ও নার্সিং",
        href: "/products?category=feeding-nursing",
        items: [
          { title: "Portable USB Bottle Warmers", href: "/products?category=feeding-nursing&search=bottle+warmer" },
          { title: "UV & Steam Bottle Sterilizers", href: "/products?category=feeding-nursing&search=sterilizer" },
          { title: "Wearable Electric Breast Pumps", href: "/products?category=feeding-nursing&search=breast+pump" },
          { title: "Silicone Fruit & Food Feeders", href: "/products?category=feeding-nursing&search=food+feeder" },
          { title: "Formula Milk Dispensers", href: "/products?category=feeding-nursing&search=milk+dispenser" },
        ],
      },
      {
        id: "health-care-gadgets",
        name: "Health & Care Gadgets",
        nameBn: "হেলথ ও কেয়ার গ্যাজেটস",
        href: "/products?category=health-care-gadgets",
        items: [
          { title: "Non-Contact Infrared Thermometers", href: "/products?category=health-care-gadgets&search=thermometer" },
          { title: "Portable Mesh Baby Nebulizers", href: "/products?category=health-care-gadgets&search=nebulizer" },
          { title: "Silicone Medicine Droppers", href: "/products?category=health-care-gadgets&search=medicine+dropper" },
          { title: "Room Humidity & Temp Monitors", href: "/products?category=health-care-gadgets&search=humidity+monitor" },
        ],
      },
    ],
  },

  // 4. SAFETY & TRAVEL
  {
    id: "safety-travel",
    name: "Safety & Travel",
    nameBn: "সেফটি ও ট্রাভেল",
    href: "/products?category=baby-safety-monitors",
    subCategories: [
      {
        id: "baby-safety-monitors",
        name: "Baby Safety & Monitors",
        nameBn: "বেবি সেফটি ও মনিটর",
        href: "/products?category=baby-safety-monitors",
        items: [
          { title: "Baby Head Protector Backpacks", href: "/products?category=baby-safety-monitors&search=head+protector" },
          { title: "Smart Video Baby Monitors", href: "/products?category=baby-safety-monitors&search=baby+monitor" },
          { title: "Silicone Corner Guards & Locks", href: "/products?category=baby-safety-monitors&search=corner+guard" },
          { title: "Crawling Knee Protector Pads", href: "/products?category=baby-safety-monitors&search=knee+pad" },
        ],
      },
      {
        id: "carriers-strollers",
        name: "Carriers & Stroller Gear",
        nameBn: "ক্যারিয়ার ও স্ট্রলার গিয়ার",
        href: "/products?category=carriers-travel-bags",
        items: [
          { title: "Ergonomic Hip-Seat Carriers", href: "/products?category=carriers-travel-bags&search=hip+seat" },
          { title: "Diaper Bags with Foldable Bed", href: "/products?category=carriers-travel-bags&search=diaper+bag" },
          { title: "Stroller Cooling Fans & Hooks", href: "/products?category=baby-strollers-gear&search=stroller+fan" },
          { title: "Car Seat Head & Neck Supports", href: "/products?category=baby-strollers-gear&search=neck+support" },
        ],
      },
    ],
  },

  // 5. PLAY & LEARNING
  {
    id: "play-learning",
    name: "Play & Learning",
    nameBn: "খেলনা ও লার্নিং",
    href: "/products?category=baby-toys-learning",
    subCategories: [
      {
        id: "tummy-time-mats",
        name: "Tummy Time & Play Mats",
        nameBn: "টামি টাইম ও প্লে ম্যাট",
        href: "/products?category=baby-toys-learning&search=mat",
        items: [
          { title: "Tummy Time Water Play Mats", href: "/products?category=baby-toys-learning&search=water+mat" },
          { title: "Foldable Waterproof Crawl Mats", href: "/products?category=baby-toys-learning&search=crawl+mat" },
          { title: "Musical Kick & Play Piano Gyms", href: "/products?category=baby-toys-learning&search=play+gym" },
        ],
      },
      {
        id: "sensory-montessori",
        name: "Sensory & Montessori Toys",
        nameBn: "সেন্সরি ও মন্টেসরি টয়",
        href: "/products?category=baby-toys-learning",
        items: [
          { title: "Silicone Stacking & Teething Toys", href: "/products?category=baby-toys-learning&search=teething" },
          { title: "Soft Cloth & Crinkle Baby Books", href: "/products?category=baby-toys-learning&search=cloth+book" },
          { title: "Musical Rotating Crib Mobiles", href: "/products?category=baby-toys-learning&search=crib+mobile" },
          { title: "Floating Bath & Squirt Toys", href: "/products?category=newborn-bath-gear&search=bath+toy" },
        ],
      },
    ],
  },

  // 6. MOM & GIFT COMBOS
  {
    id: "mom-gift-combos",
    name: "Mom & Gifts",
    nameBn: "মা ও গিফট কম্বো",
    href: "/products",
    subCategories: [
      {
        id: "newborn-gift-sets",
        name: "Newborn Gift Combos",
        nameBn: "নবজাতকের গিফট সেট",
        href: "/products?search=gift",
        items: [
          { title: "Newborn Welcome Care Boxes", href: "/products?search=welcome+box" },
          { title: "Bath & Grooming Starter Combos", href: "/products?category=newborn-bath-gear" },
          { title: "Winter Warmth Gift Bundles", href: "/products?category=winter-warmth-care" },
          { title: "Feeding & Sterilizer Combos", href: "/products?category=feeding-nursing" },
        ],
      },
      {
        id: "mom-care-essentials",
        name: "Mom & Nursing Essentials",
        nameBn: "মায়ের যত্ন ও নার্সিং",
        href: "/products?category=feeding-nursing",
        items: [
          { title: "Hands-Free Wearable Breast Pumps", href: "/products?category=feeding-nursing&search=breast+pump" },
          { title: "Ergonomic Nursing Support Pillows", href: "/products?category=head-support-sleep&search=nursing+pillow" },
          { title: "Insulated Diaper & Milk Bags", href: "/products?category=carriers-travel-bags&search=milk+bag" },
        ],
      },
    ],
  },
];
