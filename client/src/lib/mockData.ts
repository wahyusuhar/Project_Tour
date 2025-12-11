import heroImage from '@assets/generated_images/scenic_mountain_landscape_at_sunrise_for_travel_hero_banner.png';
import jeepImage from '@assets/generated_images/rugged_4x4_offroad_jeep_on_a_volcano.png';
import baliImage from '@assets/generated_images/tropical_beach_in_bali_with_turquoise_water.png';
import templeImage from '@assets/generated_images/majestic_ancient_stone_temple_at_sunrise.png';
import officeImage from '@assets/generated_images/modern_travel_agency_office_interior.png';

export const packages = [
  // Existing
  {
    id: 1,
    name: "Bali Paradise Escape",
    category: "Pantai", // Beach
    location: "Bali, Indonesia",
    duration: "4 Days 3 Nights",
    description: "Experience the ultimate tropical getaway in the heart of Bali. Relax on pristine beaches, explore vibrant culture, and witness stunning sunsets.",
    price: 3500000,
    facilities: ["Hotel 4 Star", "Private Transport", "Breakfast", "Guide", "Entrance Tickets"],
    itinerary: [
      { day: 1, activity: "Airport Pickup & Check-in" },
      { day: 2, activity: "Nusa Penida Tour" },
      { day: 3, activity: "Ubud Cultural Tour" },
      { day: 4, activity: "Souvenir Shopping & Drop Airport" }
    ],
    gallery: [baliImage, templeImage],
    image: baliImage,
    featured: true
  },
  {
    id: 2,
    name: "Mystical Borobudur Sunrise",
    category: "Candi", // Temple
    location: "Yogyakarta, Indonesia",
    duration: "2 Days 1 Night",
    description: "Witness the magical sunrise over the world's largest Buddhist temple. Explore the rich heritage of Java.",
    price: 1800000,
    facilities: ["Hotel 3 Star", "Private Transport", "Breakfast", "Jeep Tour", "Entrance Tickets"],
    itinerary: [
      { day: 1, activity: "Prambanan Temple & City Tour" },
      { day: 2, activity: "Borobudur Sunrise & Merapi Jeep Tour" }
    ],
    gallery: [templeImage, jeepImage],
    image: templeImage,
    featured: true
  },
  {
    id: 3,
    name: "Bromo Midnight Adventure",
    category: "Gunung", // Mountain
    location: "East Java, Indonesia",
    duration: "1 Day",
    description: "An unforgettable journey to the active volcano Mount Bromo. Catch the sunrise from King Kong Hill.",
    price: 750000,
    facilities: ["Transport PP", "Jeep Hardtop", "Breakfast", "Guide", "Documentation"],
    itinerary: [
      { day: 1, activity: "Midnight Pickup, Sunrise View, Crater Hike, Savana" }
    ],
    gallery: [heroImage, jeepImage],
    image: heroImage,
    featured: true
  },
  // New Packages for Categories
  {
    id: 4,
    name: "Komodo Dragon Expedition",
    category: "Alam", // Nature
    location: "Labuan Bajo, Indonesia",
    duration: "3 Days 2 Nights",
    description: "Live on board and sail through the stunning islands of Komodo National Park. Meet the ancient dragons.",
    price: 4500000,
    facilities: ["Phinisi Boat", "Full Board Meals", "Snorkeling Gear", "Guide", "Entrance Fees"],
    itinerary: [
      { day: 1, activity: "Kelor Island & Rinca Island" },
      { day: 2, activity: "Padar Island & Pink Beach" },
      { day: 3, activity: "Manta Point & Kanawa Island" }
    ],
    gallery: [baliImage, heroImage],
    image: baliImage,
    featured: false
  },
  {
    id: 5,
    name: "Penglipuran Village Tour",
    category: "Desa Wisata", // Village
    location: "Bali, Indonesia",
    duration: "1 Day",
    description: "Visit the cleanest traditional village in the world. Experience authentic Balinese culture and architecture.",
    price: 500000,
    facilities: ["Private Transport", "Lunch", "Guide", "Entrance Tickets"],
    itinerary: [
      { day: 1, activity: "Pickup, Penglipuran Village, Kintamani Lunch, Coffee Plantation" }
    ],
    gallery: [baliImage, templeImage],
    image: templeImage, // Reusing temple for cultural vibe
    featured: false
  },
  {
    id: 6,
    name: "Rinjani Trekking Challenge",
    category: "Gunung", // Mountain
    location: "Lombok, Indonesia",
    duration: "3 Days 2 Nights",
    description: "Conquer the second highest volcano in Indonesia. Witness the breathtaking Segara Anak lake.",
    price: 3200000,
    facilities: ["Guide & Porter", "Camping Gear", "Meals", "Transport", "Tickets"],
    itinerary: [
      { day: 1, activity: "Sembalun Trek to Crater Rim" },
      { day: 2, activity: "Summit Attack & Lake Descent" },
      { day: 3, activity: "Torean Descent & Drop off" }
    ],
    gallery: [heroImage, jeepImage],
    image: heroImage,
    featured: false
  },
  {
    id: 7,
    name: "Belitung Island Hopping",
    category: "Pantai", // Beach
    location: "Belitung, Indonesia",
    duration: "3 Days 2 Nights",
    description: "Explore the granite rock beaches of Belitung. Visit the famous Laskar Pelangi filming locations.",
    price: 2100000,
    facilities: ["Hotel 3 Star", "Boat Rental", "Meals", "Transport", "Guide"],
    itinerary: [
      { day: 1, activity: "East Belitung & Laskar Pelangi School" },
      { day: 2, activity: "Island Hopping (Lengkuas, Pasir, Batu Berlayar)" },
      { day: 3, activity: "City Tour & Airport Transfer" }
    ],
    gallery: [baliImage, heroImage],
    image: baliImage,
    featured: false
  },
  {
    id: 8,
    name: "Prambanan Sunset Cycle",
    category: "Candi", // Temple
    location: "Yogyakarta, Indonesia",
    duration: "Half Day",
    description: "Cycling through the villages around Prambanan temple complex and enjoy the sunset view.",
    price: 350000,
    facilities: ["Bicycle Rental", "Guide", "Snack & Drink", "Safety Gear"],
    itinerary: [
      { day: 1, activity: "Plaosan Temple, Village Cycling, Prambanan Sunset Spot" }
    ],
    gallery: [templeImage, baliImage],
    image: templeImage,
    featured: false
  },
  {
    id: 9,
    name: "Ujung Kulon Wildlife Safari",
    category: "Alam", // Nature
    location: "Banten, Indonesia",
    duration: "2 Days 1 Night",
    description: "Explore the pristine rainforest of Ujung Kulon National Park. Spot wild bulls, peacocks, and maybe the Javan Rhino.",
    price: 1500000,
    facilities: ["Boat Charter", "Homestay/Lodge", "Ranger", "Meals", "Tickets"],
    itinerary: [
      { day: 1, activity: "Handeuleum Island & Canoeing Cigenter River" },
      { day: 2, activity: "Peucang Island Trekking & Snorkeling" }
    ],
    gallery: [heroImage, baliImage],
    image: heroImage,
    featured: false
  },
   {
    id: 10,
    name: "Baduy Dalam Cultural Trek",
    category: "Desa Wisata", // Village
    location: "Banten, Indonesia",
    duration: "2 Days 1 Night",
    description: "A journey back in time. Visit the secluded Inner Baduy tribe who live without electricity and modern technology.",
    price: 850000,
    facilities: ["Transport from Jakarta", "Guide", "Homestay", "Meals", "Porter"],
    itinerary: [
      { day: 1, activity: "Trek to Cibeo Village (Inner Baduy)" },
      { day: 2, activity: "Explore Village & Trek Back" }
    ],
    gallery: [templeImage, heroImage],
    image: templeImage,
    featured: false
  }
];

export const destinations = [
  {
    id: 1,
    name: "Bali",
    image: baliImage,
    packageCount: 12,
    description: "The Island of Gods"
  },
  {
    id: 2,
    name: "Yogyakarta",
    image: templeImage,
    packageCount: 8,
    description: "Cultural Soul of Java"
  },
  {
    id: 3,
    name: "Bromo & East Java",
    image: heroImage,
    packageCount: 5,
    description: "Volcanic Landscapes"
  },
  {
    id: 4,
    name: "Labuan Bajo",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800&auto=format&fit=crop", 
    packageCount: 4,
    description: "Gateway to Komodo"
  }
];

export const jeeps = [
  {
    id: 1,
    name: "Toyota Land Cruiser FJ40",
    category: "Classic",
    capacity: "4-5 Persons",
    price: 600000,
    description: "The classic legend. Perfect for Bromo and Merapi adventures. Rugged, reliable, and photogenic.",
    image: jeepImage
  },
  {
    id: 2,
    name: "Jeep Rubicon Style",
    category: "Luxury",
    capacity: "4 Persons",
    price: 1500000,
    description: "Experience luxury off-roading with modern comfort and style.",
    image: jeepImage 
  },
  {
    id: 3,
    name: "Toyota Hiace Commuter",
    category: "Van",
    capacity: "14 Persons",
    price: 1200000,
    description: "Perfect for group tours. Spacious, comfortable with AC and reclining seats.",
    image: officeImage 
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Travel Blogger",
    content: "The Bromo sunrise tour was absolutely magical! The jeep driver was professional and knew all the best photo spots.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d"
  },
  {
    id: 2,
    name: "Budi Santoso",
    role: "Adventure Enthusiast",
    content: "Rental Jeep FJ40-nya sangat terawat. Perjalanan ke Merapi jadi aman dan seru banget. Recommended!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
  },
  {
    id: 3,
    name: "Emily Chen",
    role: "Family Traveler",
    content: "We booked the Bali package for our honeymoon. Everything was perfect from airport pickup to the hotel.",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?u=a04258114e29026302d"
  }
];

export const gallery = [
  { id: 1, url: heroImage, caption: "Sunrise at Bromo" },
  { id: 2, url: baliImage, caption: "Kelingking Beach" },
  { id: 3, url: templeImage, caption: "Borobudur Stupa" },
  { id: 4, url: jeepImage, caption: "Offroad Adventure" },
  { id: 5, url: officeImage, caption: "Our HQ" }
];

export const profile = {
  description: "Wanderlust Tour & Travel is your premier partner for exploring the hidden gems of Indonesia. Established in 2015, we have served thousands of happy travelers.",
  history: "Started as a small group of friends passionate about hiking, we grew into a full-service travel agency dedicated to authentic experiences.",
  vision: "To be the most trusted and inspiring travel partner in Indonesia.",
  mission: "Providing safe, memorable, and sustainable travel experiences for everyone.",
  image: officeImage
};

export const contact = {
  phone: "6281234567890",
  email: "hello@wanderlust.com",
  address: "Jl. Malioboro No. 123, Yogyakarta, Indonesia"
};
