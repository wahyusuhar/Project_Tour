import heroImage from '@assets/generated_images/scenic_mountain_landscape_at_sunrise_for_travel_hero_banner.png';
import jeepImage from '@assets/generated_images/rugged_4x4_offroad_jeep_on_a_volcano.png';
import baliImage from '@assets/generated_images/tropical_beach_in_bali_with_turquoise_water.png';
import templeImage from '@assets/generated_images/majestic_ancient_stone_temple_at_sunrise.png';
import officeImage from '@assets/generated_images/modern_travel_agency_office_interior.png';

export const packages = [
  {
    id: 1,
    name: "Bali Paradise Escape",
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
    featured: false
  }
];

export const jeeps = [
  {
    id: 1,
    name: "Toyota Land Cruiser FJ40",
    capacity: "4-5 Persons",
    price: 600000,
    description: "The classic legend. Perfect for Bromo and Merapi adventures. Rugged, reliable, and photogenic.",
    image: jeepImage
  },
  {
    id: 2,
    name: "Jeep Rubicon Style",
    capacity: "4 Persons",
    price: 1500000,
    description: "Experience luxury off-roading with modern comfort and style.",
    image: jeepImage // Reusing for mock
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
