export interface RoomItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  gallery: string[];
  size: string;
  guests: string;
  bed: string;
  pricePerNight: number;
  amenities: string[];
}

export const PROPERTY_INFO = {
  name: "City Living Trelleborg",
  address: "Järnvägsgatan 29, 231 45 Trelleborg, Sweden",
  rating: "8.7",
  soloRating: "8.9",
  highlights: [
    "Shared kitchen",
    "Electric kettle & Refrigerator",
    "Free private parking",
    "Superb free WiFi",
    "Airport shuttle",
    "Non-smoking rooms",
    "Family rooms",
    "Tea/coffee maker in all rooms",
  ],
  facilities: [
    "Sun terrace & garden",
    "Shared lounge & kitchen",
    "Outdoor seating & picnic area",
    "Games room",
    "Barbecue facilities",
    "Bicycle parking",
    "Free on-site private parking",
    "Airport shuttle",
  ],
  nearby: [
    { place: "Vattentornet", distance: "800 m" },
    { place: "Trelleborgs Museum", distance: "< 1 km" },
    { place: "Trelleborgen", distance: "1.2 km" },
    { place: "Trelleborgs kyrka", distance: "13 min walk" },
    { place: "Dalabadet Beach", distance: "15 min walk" },
    { place: "Malmö Airport", distance: "28 km" },
  ],
};

export const HOTEL_ROOMS: RoomItem[] = [
  {
    id: "deluxe-room",
    name: "Deluxe Room",
    tagline: "A refined stay with extra space & city views.",
    description:
      "Bright, airy proportions with tall windows, a plush double bed dressed in crisp linens, a work desk, wardrobe, refrigerator, and an in-room tea & coffee maker.",
    image: "/images/bed1.jpg",
    gallery: ["/images/bed1.jpg", "/images/kitchenclose.jpg", "/images/washroom.jpg"],
    size: "28 m²",
    guests: "2 Guests",
    bed: "Queen / Twin Setup",
    pricePerNight: 1490,
    amenities: [
      "Private bathroom & free toiletries",
      "Tea & coffee maker + electric kettle",
      "Refrigerator",
      "Work desk & wardrobe",
      "Flat-screen TV",
      "Superb free WiFi",
    ],
  },
  {
    id: "suite",
    name: "Suite",
    tagline: "Spacious family & lounge living with balcony.",
    description:
      "An expansive open-plan family suite featuring a generous lounge area with a sectional sofa, herringbone parquet floors, sea or city views, and a private bathroom.",
    image: "/images/roomint1.jpg",
    gallery: ["/images/roomint1.jpg", "/images/room_int.jpg", "/images/washroom.jpg"],
    size: "46 m²",
    guests: "Up to 4 Guests",
    bed: "King Bed + Lounge Bed",
    pricePerNight: 2190,
    amenities: [
      "Family room layout with lounge",
      "Private bathroom & shower",
      "Tea & coffee maker + refrigerator",
      "Work desk & wardrobe",
      "Access to shared kitchen & sun terrace",
      "Free private parking included",
    ],
  },
  {
    id: "family-triple",
    name: "Superior Triple",
    tagline: "Thoughtful comfort for families or longer visits.",
    description:
      "Designed for families or small groups, combining a double bed with an additional single sleeping space, dresser & wardrobe storage, refrigerator, and kettle.",
    image: "/images/bed.jpg",
    gallery: ["/images/bed.jpg", "/images/kitchenclose.jpg", "/images/washrooom2.jpg"],
    size: "34 m²",
    guests: "3 Guests",
    bed: "Double + Single Bed",
    pricePerNight: 1750,
    amenities: [
      "3 sleeping berths",
      "Private bathroom & free toiletries",
      "Electric kettle & tea/coffee maker",
      "Refrigerator & wardrobe",
      "Flat-screen TV",
      "Superb free WiFi",
    ],
  },
  {
    id: "classic-double",
    name: "Classic Double",
    tagline: "Perfect for a 1-night stay or solo getaway.",
    description:
      "Quiet comfort at Järnvägsgatan 29 with tailored upholstered headboards, warm wood flooring, a work desk, and private bathroom—rated 8.9 by solo travellers.",
    image: "/images/bed2.jpg",
    gallery: ["/images/bed2.jpg", "/images/washrooom2.jpg", "/images/int2.jpg"],
    size: "22 m²",
    guests: "1–2 Guests",
    bed: "Double / Twin Bed",
    pricePerNight: 1290,
    amenities: [
      "Private shower bathroom",
      "Work desk & wardrobe",
      "Tea/coffee maker & kettle",
      "Flat-screen TV",
      "Free private parking",
    ],
  },
];

export const TOUR_SLIDES = [
  {
    title: "Historic Brick Exterior — Järnvägsgatan 29",
    subtitle: "Rated 8.7 by guests in central Trelleborg with free private parking",
    image: "/images/hero.jpg",
  },
  {
    title: "The Grand Staircase",
    subtitle: "Original wood paneling and welcoming historic foyer",
    image: "/images/int.jpg",
  },
  {
    title: "Deluxe Room",
    subtitle: "Sunlit windows, work desk, and Nordic neutral textiles",
    image: "/images/bed1.jpg",
  },
  {
    title: "Family Suite & Living Area",
    subtitle: "Herringbone floors, spacious seating, and private bathroom",
    image: "/images/roomint1.jpg",
  },
  {
    title: "Evening Lounge",
    subtitle: "Quiet seating for relaxing after exploring Trelleborg",
    image: "/images/room_int.jpg",
  },
  {
    title: "In-Room Tea, Coffee & Kettle Station",
    subtitle: "Included in every room alongside refrigerator and shared kitchen access",
    image: "/images/kitchenclose.jpg",
  },
  {
    title: "Superior Triple Room",
    subtitle: "Flexible family sleeping arrangements with wardrobe and TV",
    image: "/images/bed.jpg",
  },
  {
    title: "Classic Double Room",
    subtitle: "Ideal for solo travellers (rated 8.9 for location) and 1-night stays",
    image: "/images/bed2.jpg",
  },
  {
    title: "Quiet Upper Hallways",
    subtitle: "Calm, well-lit corridors across every floor",
    image: "/images/int2.jpg",
  },
  {
    title: "Private Modern Bathroom",
    subtitle: "Walk-in shower, crisp tiling, and complimentary toiletries",
    image: "/images/washroom.jpg",
  },
  {
    title: "Upper-Floor Shower Room",
    subtitle: "Cozy timber ceiling detail with modern shower fixtures",
    image: "/images/washrooom2.jpg",
  },
];
