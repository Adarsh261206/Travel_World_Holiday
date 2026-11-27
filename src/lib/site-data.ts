import rajasthanImg from "@/assets/site/rajasthan.jpg";
import keralaImg from "@/assets/site/kerala.jpg";
import ladakhImg from "@/assets/site/ladakh.jpg";
import kashmirImg from "@/assets/site/kashmir.jpg";
import himachalImg from "@/assets/site/himachal.jpg";
import uttarakhandImg from "@/assets/site/uttarakhand.jpg";
import northeastImg from "@/assets/site/northeast.jpg";
import karnatakaImg from "@/assets/site/karnataka.jpg";
import goaImg from "@/assets/site/goa.jpg";
import andamanImg from "@/assets/site/andaman.jpg";
import goldenTriangleImg from "@/assets/site/golden-triangle.jpg";
import baliImg from "@/assets/site/bali.jpg";
import dubaiImg from "@/assets/site/dubai.jpg";
import singaporeImg from "@/assets/site/singapore.jpg";
import thailandImg from "@/assets/site/thailand.jpg";
import malaysiaImg from "@/assets/site/malaysia.jpg";
import europeImg from "@/assets/site/europe.jpg";
import switzerlandImg from "@/assets/site/switzerland.jpg";
import usaImg from "@/assets/site/usa.jpg";
import usaWestImg from "@/assets/site/usa-west.jpg";
import australiaImg from "@/assets/site/australia.jpg";
import maldivesImg from "@/assets/site/maldives.jpg";
import sriLankaImg from "@/assets/site/sri-lanka.jpg";
import vietnamImg from "@/assets/site/vietnam.jpg";
import bhutanImg from "@/assets/site/bhutan.jpg";
import beachImg from "@/assets/site/beach.jpg";

export type Region = "India" | "International";

export type Destination = {
  slug: string;
  name: string;
  region: Region;
  country: string;
  tagline: string;
  blurb: string;
  image: string;
  bestFor: string[];
  highlights: string[];
};

export type PriceTier = {
  pax: string;
  budget: number;
  standard: number;
  deluxe: number;
};

export type PackageItem = {
  slug: string;
  title: string;
  destinationSlug: string;
  region: Region;
  duration: string;
  nights: number;
  cities: string[];
  summary: string;
  image: string;
  priceFrom: number;
  priceUnit: string;
  tiers?: PriceTier[];
  childTier?: PriceTier;
  inclusions: string[];
  exclusions?: string[];
  hotels?: string[];
  featured?: boolean;
  offer?: boolean;
};

export const site = {
  name: "Travel World Holidays",
  legalName: "Travel World Holidays",
  tagline: "Your Journey, Our Expertise — Memories for a Lifetime",
  shortTagline: "Quality is our responsibility.",
  founded: "2014",
  domain: "https://thetravelworldholidays.in",
  description:
    "A Mumbai-based inbound and outbound travel house since 2014. Custom holidays, air tickets, hotels, visas, MICE, car rentals and destination events across India and the world.",
  phone: "+91 98920 29466",
  phoneHref: "+919892029466",
  phoneAlt: "+91 79776 54104",
  phoneAltHref: "+917977654104",
  landline: "+91 22 2592 9466",
  landlineHref: "+912225929466",
  email: "info@travelworldholidays.com",
  emailAlt: "travelworldholidays1@gmail.com",
  address: {
    line1: "First Floor, Office No. PAP-01, Sant Jalaram Bappa Market",
    line2: "Opp. Oswal Super Market, S. L. Road, Mulund (W)",
    city: "Mumbai — 400 080, Maharashtra, India",
  },
  secondaryAddress: {
    line1: "Ecstasy Business Center, Ground Floor, Office No. 27",
    line2: "City of Joy, J. D. Road, Mulund (W)",
    city: "Mumbai — 400 080, Maharashtra, India",
  },
  gst: "27APDPK7855H2ZJ",
  msme: "MH-19-0144151",
  hours: "Mon – Sat · 10:00 to 19:00 · 24/7 on-tour assistance",
  founder: {
    name: "Govind P. Kamble",
    role: "Founder & CEO",
    quote:
      "Travel is a people-based business. Our job is to know the destination well enough to make every journey feel personal.",
  },
};

export const navLinks = [
  { to: "/destinations", label: "Destinations" },
  { to: "/packages", label: "Packages" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export const stats = [
  { value: "2014", label: "Founded in Mumbai" },
  { value: "30+", label: "Destinations covered" },
  { value: "4", label: "Industry memberships" },
  { value: "24/7", label: "On-tour support" },
];

export const values = [
  {
    title: "Open mindedness",
    body: "We listen actively, communicate openly and value feedback. We foster a climate of trust and constantly challenge the status quo.",
  },
  {
    title: "Strength in diversity",
    body: "Ideas and input come from around the world. We build diverse teams and invest in the abilities of every individual.",
  },
  {
    title: "Freedom through responsibility",
    body: "Our people get accountability, ownership and the resources to deliver. We set standards and keep them.",
  },
  {
    title: "Enterprising spirit",
    body: "An innovative, creative environment where we celebrate success and never stop improving the way we travel.",
  },
];

export const services = [
  {
    title: "Air ticketing",
    description:
      "Domestic and international air bookings with competitive fares and sensible routings.",
    group: "Travel",
  },
  {
    title: "Custom tour packages",
    description:
      "Personalised India and world holidays designed around your budget, pace and people.",
    group: "Travel",
  },
  {
    title: "Hotel reservations",
    description:
      "Hand-picked stays in India and abroad, from city hotels and resorts to houseboats.",
    group: "Travel",
  },
  {
    title: "Visa & passport",
    description:
      "Passport applications, renewals, visa guidance, travel insurance and documentation.",
    group: "Travel",
  },
  {
    title: "Car & coach rentals",
    description:
      "Chauffeur-driven cars and coaches for airport transfers, city travel and road trips.",
    group: "Travel",
  },
  {
    title: "Railway & cruise",
    description: "Rail bookings, rail passes, luxury cruises and island sailings.",
    group: "Travel",
  },
  {
    title: "MICE & corporate travel",
    description: "Conferences, conventions, incentive tours, offsites and team-building events.",
    group: "Business",
  },
  {
    title: "Destination weddings",
    description:
      "Venue selection, travel, accommodation and on-ground coordination for wedding groups.",
    group: "Events",
  },
  {
    title: "Team building events",
    description:
      "End-to-end planning for corporate offsites, retreats and team-building activities.",
    group: "Events",
  },
  {
    title: "Honeymoon & family tours",
    description: "Slow, private itineraries with the small details that make a holiday memorable.",
    group: "Travel",
  },
  {
    title: "Pilgrimage tours",
    description: "Char Dham, Kailash Mansarovar, temple circuits and religious group journeys.",
    group: "Travel",
  },
  {
    title: "Foreign exchange",
    description: "Currency exchange, travel cards and travel insurance for international trips.",
    group: "Travel",
  },
  {
    title: "Special interest travel",
    description:
      "Student tours, medical tourism, cinema tourism, wellness, Ayurveda and yoga retreats.",
    group: "Travel",
  },
];

export const serviceGroups = ["Travel", "Business", "Events"] as const;

export const carRental = {
  eyebrow: "Car & coach rentals",
  title: "Need a ride? We are here to serve you.",
  description:
    "Chauffeur-driven sedans, SUVs and coaches for airport transfers, corporate travel, family holidays and outstation road trips. Available 24/7 with advance reservation.",
  features: [
    "24/7 service and express airport pickups",
    "Advance reservation for peak dates",
    "Discounts for regular customers",
    "Professional, verified drivers",
    "Sanitised, well-maintained vehicles",
    "Outstation and multi-city itineraries",
  ],
  cities: [
    "Mumbai",
    "Pune",
    "Nashik",
    "Lonavala",
    "Alibaug",
    "Aurangabad",
    "Goa",
    "Karnataka",
    "Gujarat",
  ],
  phone: "98920 29466",
  phoneAlt: "79776 54104",
};

export const destinations: Destination[] = [
  {
    slug: "rajasthan",
    name: "Rajasthan",
    region: "India",
    country: "India",
    tagline: "Palaces, desert and living history.",
    blurb:
      "Sandstone cities, palace courtyards and a desert that turns gold twice a day. Rajasthan is forts, bazaars, royal kitchens and long drives between them.",
    image: rajasthanImg,
    bestFor: ["Heritage", "Families", "Photography"],
    highlights: [
      "Amber Fort, Jaipur",
      "Mehrangarh Fort, Jodhpur",
      "Lake Pichola, Udaipur",
      "Jaisalmer desert camps",
      "Ranthambore wildlife",
    ],
  },
  {
    slug: "kerala",
    name: "Kerala",
    region: "India",
    country: "India",
    tagline: "Backwaters, tea hills and a slower coast.",
    blurb:
      "A private houseboat through Alleppey's canals, tea rows disappearing into mist in Munnar, and a coast that asks you to do less.",
    image: keralaImg,
    bestFor: ["Honeymoon", "Wellness", "Families"],
    highlights: [
      "Alleppey backwaters",
      "Munnar tea estates",
      "Thekkady wildlife",
      "Kovalam and Marari beaches",
      "Ayurveda retreats",
    ],
  },
  {
    slug: "kashmir",
    name: "Kashmir",
    region: "India",
    country: "India",
    tagline: "Lakes, meadows and mountain air.",
    blurb:
      "Shikaras on Dal at dawn, saffron fields in Pampore, Gulmarg under snow and Pahalgam's pine valleys. A landscape that changes with every season.",
    image: kashmirImg,
    bestFor: ["Families", "Honeymoon", "Nature"],
    highlights: [
      "Dal Lake houseboats",
      "Gulmarg gondola",
      "Pahalgam valleys",
      "Sonmarg",
      "Mughal gardens",
    ],
  },
  {
    slug: "ladakh",
    name: "Ladakh",
    region: "India",
    country: "India",
    tagline: "High passes, monasteries and impossible light.",
    blurb:
      "Empty roads at 5,000 metres, monasteries on rock and the kind of silence that stays with you. Best planned slowly, with time to acclimatise.",
    image: ladakhImg,
    bestFor: ["Adventure", "Road trips", "Photography"],
    highlights: [
      "Khardung La",
      "Pangong Lake",
      "Nubra Valley",
      "Thiksey Monastery",
      "Leh old town",
    ],
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    region: "India",
    country: "India",
    tagline: "Deodar forests and Himalayan roads.",
    blurb:
      "Shimla's old verandahs, Manali's apple orchards, Spiti's cold desert and Tirthan's trout streams. Mountain country for every kind of traveller.",
    image: himachalImg,
    bestFor: ["Families", "Road trips", "Adventure"],
    highlights: ["Shimla", "Manali", "Kasol and Parvati Valley", "Spiti Valley", "Dharamshala"],
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    region: "India",
    country: "India",
    tagline: "Rivers, forests and the Char Dham trail.",
    blurb:
      "Haridwar and Rishikesh on the Ganga, Nainital's lake, Jim Corbett's forests and the high pilgrimage routes beyond.",
    image: uttarakhandImg,
    bestFor: ["Pilgrimage", "Families", "Wildlife"],
    highlights: [
      "Haridwar and Rishikesh",
      "Nainital",
      "Jim Corbett National Park",
      "Mussoorie",
      "Char Dham",
    ],
  },
  {
    slug: "north-east",
    name: "North East India",
    region: "India",
    country: "India",
    tagline: "Tea gardens, monasteries and cloud forests.",
    blurb:
      "Darjeeling's toy train, Gangtok's monasteries, Pelling's views and the quiet hill roads of Sikkim and the northeast.",
    image: northeastImg,
    bestFor: ["Nature", "Culture", "Slow travel"],
    highlights: ["Darjeeling", "Gangtok", "Pelling", "Lachung and Yumthang", "Kalimpong"],
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    region: "India",
    country: "India",
    tagline: "Palaces, coffee country and the Nilgiris.",
    blurb:
      "Mysore's palace, Coorg's coffee estates, Ooty's hill roads and the temple towns of the Deccan.",
    image: karnatakaImg,
    bestFor: ["Families", "Road trips", "Nature"],
    highlights: ["Mysore Palace", "Coorg coffee estates", "Ooty", "Kodaikanal", "Hampi"],
  },
  {
    slug: "goa",
    name: "Goa",
    region: "India",
    country: "India",
    tagline: "The unhurried coast.",
    blurb:
      "Portuguese houses in Assagao, empty south beaches, long lunches and river cruises. Goa at its own pace.",
    image: goaImg,
    bestFor: ["Weekends", "Friends", "Families"],
    highlights: [
      "North Goa beaches",
      "South Goa quiet coast",
      "Old Goa churches",
      "Mandovi river cruise",
      "Assagao cafés",
    ],
  },
  {
    slug: "andaman",
    name: "Andaman & Nicobar",
    region: "India",
    country: "India",
    tagline: "Reefs, quiet sand and island time.",
    blurb:
      "Turquoise water, coral reefs and rainforest islands. A rare Indian holiday where the sea is the main event.",
    image: andamanImg,
    bestFor: ["Honeymoon", "Snorkelling", "Families"],
    highlights: ["Radhanagar Beach", "Scuba diving", "Cellular Jail", "Neil Island", "Havelock"],
  },
  {
    slug: "golden-triangle",
    name: "Golden Triangle",
    region: "India",
    country: "India",
    tagline: "Delhi, Agra and Jaipur.",
    blurb:
      "The classic first journey through India — Mughal monuments, the Taj Mahal at sunrise and Rajasthan's pink capital.",
    image: goldenTriangleImg,
    bestFor: ["First-time visitors", "Culture", "Short trips"],
    highlights: ["Taj Mahal, Agra", "Agra Fort", "Amber Fort, Jaipur", "Hawa Mahal", "Old Delhi"],
  },
  {
    slug: "bali",
    name: "Bali",
    region: "International",
    country: "Indonesia",
    tagline: "Temples, rice terraces and warm sea.",
    blurb:
      "Ubud's green interior, Kuta's beaches and a culture of temples and ceremonies. Easy to love, hard to leave.",
    image: baliImg,
    bestFor: ["Honeymoon", "Families", "Wellness"],
    highlights: [
      "Ubud rice terraces",
      "Tanah Lot",
      "Nusa Penida",
      "Seminyak sunsets",
      "Balinese spas",
    ],
  },
  {
    slug: "dubai",
    name: "Dubai",
    region: "International",
    country: "United Arab Emirates",
    tagline: "Big skyline, desert and sea.",
    blurb:
      "Burj Khalifa, desert safaris, old Dubai's souks and beach hotels that make a short break feel complete.",
    image: dubaiImg,
    bestFor: ["Families", "Shopping", "Short breaks"],
    highlights: [
      "Burj Khalifa",
      "Desert safari",
      "Dubai Marina",
      "Old Dubai souks",
      "Palm Jumeirah",
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    region: "International",
    country: "Singapore",
    tagline: "A city that works beautifully.",
    blurb:
      "Gardens by the Bay, Sentosa, hawker food and a skyline that looks best from the water. Ideal for first international trips.",
    image: singaporeImg,
    bestFor: ["Families", "First-timers", "City breaks"],
    highlights: [
      "Marina Bay Sands",
      "Gardens by the Bay",
      "Sentosa",
      "Singapore Zoo",
      "Hawker centres",
    ],
  },
  {
    slug: "thailand",
    name: "Thailand",
    region: "International",
    country: "Thailand",
    tagline: "Beaches, temples and street food.",
    blurb:
      "Bangkok's energy, Pattaya's coast, Phuket's islands and Chiang Mai's old city — a holiday that suits almost every group.",
    image: thailandImg,
    bestFor: ["Friends", "Families", "Honeymoon"],
    highlights: ["Bangkok temples", "Phi Phi islands", "Phuket", "Pattaya", "Chiang Mai"],
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    region: "International",
    country: "Malaysia",
    tagline: "City, highlands and rainforest.",
    blurb:
      "Kuala Lumpur's towers, Genting's cool highlands, Penang's food streets and Langkawi's beaches in one journey.",
    image: malaysiaImg,
    bestFor: ["Families", "City breaks", "Food"],
    highlights: ["Petronas Towers", "Genting Highlands", "Penang", "Langkawi", "Batu Caves"],
  },
  {
    slug: "europe",
    name: "Europe",
    region: "International",
    country: "Multi-country",
    tagline: "Grand cities, rail routes and alpine air.",
    blurb:
      "London, Paris, Amsterdam, the Rhine, Lucerne and Rome — a first Europe journey stitched together with comfortable rail and coach travel.",
    image: europeImg,
    bestFor: ["First-timers", "Couples", "Families"],
    highlights: ["London", "Paris", "Amsterdam", "Lucerne and Jungfraujoch", "Rome"],
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    region: "International",
    country: "Switzerland",
    tagline: "Lakes, mountains and slow trains.",
    blurb:
      "Lucerne, Interlaken, Jungfraujoch and the Glacier Express. The kind of scenery that makes every window seat worth it.",
    image: switzerlandImg,
    bestFor: ["Honeymoon", "Families", "Scenic rail"],
    highlights: ["Jungfraujoch", "Lucerne", "Interlaken", "Glacier Express", "Zermatt"],
  },
  {
    slug: "usa",
    name: "USA",
    region: "International",
    country: "United States",
    tagline: "Two coasts, two very different journeys.",
    blurb:
      "New York, Washington and Niagara on the east; Las Vegas, Los Angeles and San Francisco on the west. Big distances, best planned well.",
    image: usaImg,
    bestFor: ["Families", "Road trips", "First-timers"],
    highlights: ["New York City", "Niagara Falls", "Las Vegas", "Los Angeles", "San Francisco"],
  },
  {
    slug: "maldives",
    name: "Maldives",
    region: "International",
    country: "Maldives",
    tagline: "Overwater villas and nothing on the agenda.",
    blurb:
      "A resort, a reef and a horizon. The easiest place in the world to do absolutely nothing beautifully.",
    image: maldivesImg,
    bestFor: ["Honeymoon", "Anniversaries", "Luxury"],
    highlights: [
      "Overwater villas",
      "Snorkelling and diving",
      "Island hopping",
      "Sunset cruises",
      "Private dining",
    ],
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    region: "International",
    country: "Sri Lanka",
    tagline: "Ancient rock, tea country and coast.",
    blurb:
      "Dambulla and Sigiriya, Kandy's temple, Nuwara Eliya's tea hills and Colombo's food. A compact island with a lot inside.",
    image: sriLankaImg,
    bestFor: ["Families", "Culture", "Nature"],
    highlights: ["Sigiriya Rock", "Dambulla caves", "Kandy", "Nuwara Eliya", "Colombo"],
  },
  {
    slug: "vietnam-cambodia",
    name: "Vietnam & Cambodia",
    region: "International",
    country: "Vietnam · Cambodia",
    tagline: "Limestone bays and temple cities.",
    blurb:
      "Ha Long Bay, Hanoi's old quarter, Hoi An's lanterns and Angkor's temples — a richly textured Indochina journey.",
    image: vietnamImg,
    bestFor: ["Culture", "Photography", "Adventure"],
    highlights: ["Ha Long Bay", "Hanoi", "Hoi An", "Angkor Wat", "Mekong Delta"],
  },
  {
    slug: "bhutan",
    name: "Bhutan",
    region: "International",
    country: "Bhutan",
    tagline: "The last Himalayan kingdom.",
    blurb:
      "Tiger's Nest, dzongs in Paro and Punakha, and a country that measures progress differently. Small groups, slow days.",
    image: bhutanImg,
    bestFor: ["Culture", "Wellness", "Honeymoon"],
    highlights: [
      "Tiger's Nest Monastery",
      "Punakha Dzong",
      "Thimphu",
      "Paro Valley",
      "Dochula Pass",
    ],
  },
  {
    slug: "australia-new-zealand",
    name: "Australia & New Zealand",
    region: "International",
    country: "Australia · New Zealand",
    tagline: "Two countries, one grand journey.",
    blurb:
      "Sydney and the Gold Coast, then Rotorua, Queenstown and Christchurch. Long distances made easy with internal flights and coaches.",
    image: australiaImg,
    bestFor: ["Families", "Adventure", "Once-in-a-lifetime"],
    highlights: [
      "Sydney",
      "Gold Coast",
      "Cairns and the Great Barrier Reef",
      "Queenstown",
      "Rotorua",
    ],
  },
  {
    slug: "mauritius",
    name: "Mauritius",
    region: "International",
    country: "Mauritius",
    tagline: "Lagoon blue and unhurried.",
    blurb:
      "Reef-protected lagoons, Creole food, sugarcane fields and resorts that make an easy, warm-weather escape.",
    image: maldivesImg,
    bestFor: ["Honeymoon", "Families", "Weddings"],
    highlights: ["Trou aux Biches", "Le Morne", "Chamarel", "Port Louis", "Île aux Cerfs"],
  },
  {
    slug: "south-africa",
    name: "South Africa",
    region: "International",
    country: "South Africa",
    tagline: "Safari, coastline and Cape wine.",
    blurb:
      "Cape Town, the Garden Route and a Big Five safari. A long-haul journey with remarkable range.",
    image: beachImg,
    bestFor: ["Safari", "Adventure", "Families"],
    highlights: [
      "Cape Town",
      "Table Mountain",
      "Kruger National Park",
      "Garden Route",
      "Winelands",
    ],
  },
];

const domesticInclusions = [
  "Accommodation in the mentioned hotel or similar",
  "Daily breakfast and dinner at the hotel",
  "AC vehicle for sightseeing as per itinerary",
  "Driver allowance, toll tax and parking",
];

const domesticExclusions = [
  "Air fare and train tickets",
  "Monument and entrance charges",
  "Personal expenses, tips and laundry",
  "Guide and entrance fees during sightseeing",
  "Government taxes, as applicable",
];

const internationalInclusions = [
  "Return economy airfare and airport transfers",
  "Accommodation on twin-sharing basis",
  "Daily breakfast as mentioned in the itinerary",
  "Sightseeing and inter-city travel as per itinerary",
  "Visa assistance and travel insurance guidance",
];

const internationalExclusions = [
  "Passport fees and personal expenses",
  "Meals not mentioned in the itinerary",
  "Optional tours and entrance fees not listed",
  "Tips, laundry and telephone charges",
  "Taxes and surcharges as applicable",
];

export const packages: PackageItem[] = [
  {
    slug: "golden-triangle-5n",
    title: "Golden Triangle",
    destinationSlug: "golden-triangle",
    region: "India",
    duration: "5 nights / 6 days",
    nights: 5,
    cities: ["Delhi", "Agra", "Jaipur"],
    summary:
      "Delhi's history, the Taj Mahal at sunrise and Jaipur's forts — India's classic first journey.",
    image: goldenTriangleImg,
    priceFrom: 18000,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 18000, standard: 20300, deluxe: 25700 },
      { pax: "4 pax", budget: 15500, standard: 17900, deluxe: 23400 },
      { pax: "6 pax", budget: 14000, standard: 16500, deluxe: 22000 },
      { pax: "Extra person", budget: 10500, standard: 13000, deluxe: 17100 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
    featured: true,
  },
  {
    slug: "royal-rajasthan-6n",
    title: "Royal Rajasthan",
    destinationSlug: "rajasthan",
    region: "India",
    duration: "6 nights / 7 days",
    nights: 6,
    cities: ["Jaipur", "Jodhpur", "Jaisalmer", "Bikaner"],
    summary: "Forts, desert camps and blue-city lanes across Rajasthan's most storied cities.",
    image: rajasthanImg,
    priceFrom: 22700,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 22700, standard: 25950, deluxe: 29200 },
      { pax: "4 pax", budget: 19400, standard: 22800, deluxe: 26000 },
      { pax: "6 pax", budget: 17400, standard: 20700, deluxe: 21900 },
      { pax: "Extra person", budget: 11300, standard: 14400, deluxe: 17500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "mystic-rajasthan-7n",
    title: "Mystic Rajasthan",
    destinationSlug: "rajasthan",
    region: "India",
    duration: "7 nights / 8 days",
    nights: 7,
    cities: ["Jaipur", "Ajmer", "Jodhpur", "Mount Abu", "Udaipur"],
    summary:
      "A slower loop through Rajasthan, ending in Udaipur's lake palaces and Mount Abu's hills.",
    image: rajasthanImg,
    priceFrom: 24700,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 24700, standard: 29600, deluxe: 36000 },
      { pax: "4 pax", budget: 21100, standard: 26200, deluxe: 32500 },
      { pax: "6 pax", budget: 18800, standard: 23800, deluxe: 30100 },
      { pax: "Extra person", budget: 12300, standard: 16400, deluxe: 20000 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "uttarakhand-haridwar-mussoorie-4n",
    title: "Haridwar, Rishikesh & Mussoorie",
    destinationSlug: "uttarakhand",
    region: "India",
    duration: "4 nights / 5 days",
    nights: 4,
    cities: ["Haridwar", "Rishikesh", "Mussoorie"],
    summary: "Ganga aarti, riverside Rishikesh and the cool air of Mussoorie in one short break.",
    image: uttarakhandImg,
    priceFrom: 19300,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 19300, standard: 22500, deluxe: 25200 },
      { pax: "4 pax", budget: 16800, standard: 20000, deluxe: 22800 },
      { pax: "6 pax", budget: 15300, standard: 18500, deluxe: 21300 },
      { pax: "Extra person", budget: 10000, standard: 12800, deluxe: 15500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "uttarakhand-nainital-corbett-5n",
    title: "Nainital & Jim Corbett",
    destinationSlug: "uttarakhand",
    region: "India",
    duration: "5 nights / 6 days",
    nights: 5,
    cities: ["Nainital", "Kausani", "Jim Corbett"],
    summary: "Lake towns, Himalayan views and a wildlife stop in Corbett's sal forests.",
    image: uttarakhandImg,
    priceFrom: 23150,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 23150, standard: 27200, deluxe: 32200 },
      { pax: "4 pax", budget: 20100, standard: 24200, deluxe: 29500 },
      { pax: "6 pax", budget: 18200, standard: 22300, deluxe: 27500 },
      { pax: "Extra person", budget: 11000, standard: 14000, deluxe: 17000 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "uttarakhand-nainital-mussoorie-7n",
    title: "Uttarakhand Grand Tour",
    destinationSlug: "uttarakhand",
    region: "India",
    duration: "7 nights / 8 days",
    nights: 7,
    cities: ["Nainital", "Kausani", "Jim Corbett", "Mussoorie"],
    summary: "A week across Uttarakhand's lakes, hill stations and forest edges.",
    image: uttarakhandImg,
    priceFrom: 29500,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 29500, standard: 34800, deluxe: 40000 },
      { pax: "4 pax", budget: 25800, standard: 31100, deluxe: 36300 },
      { pax: "6 pax", budget: 23400, standard: 28700, deluxe: 33900 },
      { pax: "Extra person", budget: 13500, standard: 17000, deluxe: 21500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "himachal-shimla-manali-5n",
    title: "Shimla & Manali",
    destinationSlug: "himachal-pradesh",
    region: "India",
    duration: "5 nights / 6 days",
    nights: 5,
    cities: ["Shimla", "Manali"],
    summary: "Colonial Shimla, the Kullu valley and Manali's orchards and mountain roads.",
    image: himachalImg,
    priceFrom: 21100,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 21100, standard: 22900, deluxe: 26500 },
      { pax: "4 pax", budget: 18900, standard: 20800, deluxe: 24300 },
      { pax: "6 pax", budget: 17100, standard: 18800, deluxe: 22500 },
      { pax: "Extra person", budget: 10500, standard: 12500, deluxe: 15500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
    featured: true,
  },
  {
    slug: "himachal-shimla-manali-chandigarh-6n",
    title: "Shimla, Manali & Chandigarh",
    destinationSlug: "himachal-pradesh",
    region: "India",
    duration: "6 nights / 7 days",
    nights: 6,
    cities: ["Shimla", "Manali", "Chandigarh"],
    summary: "A classic Himachal circuit with a night in Chandigarh's planned city.",
    image: himachalImg,
    priceFrom: 22400,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 22400, standard: 24300, deluxe: 28000 },
      { pax: "4 pax", budget: 20100, standard: 21900, deluxe: 25700 },
      { pax: "6 pax", budget: 18300, standard: 20200, deluxe: 23900 },
      { pax: "Extra person", budget: 12500, standard: 15000, deluxe: 17400 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "kerala-cochin-munnar-5n",
    title: "Cochin, Munnar & Alleppey",
    destinationSlug: "kerala",
    region: "India",
    duration: "5 nights / 6 days",
    nights: 5,
    cities: ["Cochin", "Munnar", "Thekkady", "Alleppey"],
    summary: "Tea hills, spice country and a night on the backwaters.",
    image: keralaImg,
    priceFrom: 22700,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 22700, standard: 25700, deluxe: 29100 },
      { pax: "4 pax", budget: 21000, standard: 24000, deluxe: 27300 },
      { pax: "6 pax", budget: 19300, standard: 22300, deluxe: 25700 },
      { pax: "Extra person", budget: 11000, standard: 12500, deluxe: 16500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
    featured: true,
  },
  {
    slug: "kerala-munnar-kovalam-6n",
    title: "Kerala Hills & Coast",
    destinationSlug: "kerala",
    region: "India",
    duration: "6 nights / 7 days",
    nights: 6,
    cities: ["Munnar", "Thekkady", "Alleppey", "Kovalam"],
    summary: "From the tea hills to the backwaters and a final stretch on Kovalam's beach.",
    image: keralaImg,
    priceFrom: 24200,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 24200, standard: 29300, deluxe: 35800 },
      { pax: "4 pax", budget: 21700, standard: 26900, deluxe: 32900 },
      { pax: "6 pax", budget: 20700, standard: 25800, deluxe: 31900 },
      { pax: "Extra person", budget: 11300, standard: 13500, deluxe: 16600 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "kerala-cochin-kanyakumari-8n",
    title: "Kerala & Kanyakumari",
    destinationSlug: "kerala",
    region: "India",
    duration: "8 nights / 9 days",
    nights: 8,
    cities: ["Cochin", "Munnar", "Thekkady", "Alleppey", "Kanyakumari", "Kovalam"],
    summary: "A full southern sweep — backwaters, tea country, the southern tip and the coast.",
    image: keralaImg,
    priceFrom: 29500,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 29500, standard: 33000, deluxe: 39200 },
      { pax: "4 pax", budget: 26800, standard: 30200, deluxe: 36500 },
      { pax: "6 pax", budget: 24300, standard: 28000, deluxe: 34200 },
      { pax: "Extra person", budget: 13500, standard: 16200, deluxe: 19500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "north-east-darjeeling-gangtok-5n",
    title: "Darjeeling & Gangtok",
    destinationSlug: "north-east",
    region: "India",
    duration: "5 nights / 6 days",
    nights: 5,
    cities: ["Darjeeling", "Kalimpong", "Gangtok"],
    summary: "Tea gardens, monastery mornings and Kanchenjunga views.",
    image: northeastImg,
    priceFrom: 28500,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 28500, standard: 35700, deluxe: 40900 },
      { pax: "4 pax", budget: 24200, standard: 31400, deluxe: 36700 },
      { pax: "6 pax", budget: 22400, standard: 29600, deluxe: 34900 },
      { pax: "Extra person", budget: 11300, standard: 13500, deluxe: 15700 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "north-east-gangtok-pelling-6n",
    title: "Gangtok, Pelling & Darjeeling",
    destinationSlug: "north-east",
    region: "India",
    duration: "6 nights / 7 days",
    nights: 6,
    cities: ["Gangtok", "Pelling", "Darjeeling"],
    summary: "Sikkim's monasteries and mountain viewpoints, finishing in Darjeeling.",
    image: northeastImg,
    priceFrom: 32500,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 32500, standard: 39000, deluxe: 45000 },
      { pax: "4 pax", budget: 26500, standard: 34000, deluxe: 40000 },
      { pax: "6 pax", budget: 24500, standard: 32000, deluxe: 35000 },
      { pax: "Extra person", budget: 11000, standard: 14400, deluxe: 16500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "north-east-lachung-gangtok-8n",
    title: "Sikkim Deep Journey",
    destinationSlug: "north-east",
    region: "India",
    duration: "8 nights / 9 days",
    nights: 8,
    cities: ["Lachung", "Gangtok", "Pelling", "Darjeeling"],
    summary: "The longer Sikkim route — Yumthang valley, high monasteries and old Darjeeling.",
    image: northeastImg,
    priceFrom: 40800,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 40800, standard: 50700, deluxe: 57400 },
      { pax: "4 pax", budget: 32200, standard: 43700, deluxe: 50400 },
      { pax: "6 pax", budget: 30900, standard: 40000, deluxe: 46700 },
      { pax: "Extra person", budget: 14400, standard: 17200, deluxe: 19500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "kashmir-katra-patnitop-3n",
    title: "Katra & Patnitop",
    destinationSlug: "kashmir",
    region: "India",
    duration: "3 nights / 4 days",
    nights: 3,
    cities: ["Katra", "Patnitop"],
    summary: "A short Vaishno Devi pilgrimage with a quiet stop in Patnitop's pine hills.",
    image: kashmirImg,
    priceFrom: 16000,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 16000, standard: 18800, deluxe: 22700 },
      { pax: "4 pax", budget: 14000, standard: 16900, deluxe: 20800 },
      { pax: "6 pax", budget: 13500, standard: 16200, deluxe: 20400 },
      { pax: "Extra person", budget: 8400, standard: 10500, deluxe: 13500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "kashmir-srinagar-pahalgam-5n",
    title: "Srinagar, Gulmarg & Pahalgam",
    destinationSlug: "kashmir",
    region: "India",
    duration: "5 nights / 6 days",
    nights: 5,
    cities: ["Srinagar", "Gulmarg", "Pahalgam"],
    summary: "Dal Lake, the Gulmarg gondola and Pahalgam's valleys — Kashmir's classic circuit.",
    image: kashmirImg,
    priceFrom: 21500,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 21500, standard: 25800, deluxe: 36000 },
      { pax: "4 pax", budget: 18500, standard: 22800, deluxe: 32900 },
      { pax: "6 pax", budget: 18200, standard: 22000, deluxe: 32000 },
      { pax: "Extra person", budget: 11400, standard: 12800, deluxe: 15200 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
    featured: true,
  },
  {
    slug: "kashmir-srinagar-sonmarg-6n",
    title: "Kashmir Grand Tour",
    destinationSlug: "kashmir",
    region: "India",
    duration: "6 nights / 7 days",
    nights: 6,
    cities: ["Srinagar", "Gulmarg", "Sonmarg", "Pahalgam"],
    summary: "A full week in the valley with Sonmarg's glaciers and Pahalgam's meadows.",
    image: kashmirImg,
    priceFrom: 24500,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 24500, standard: 29000, deluxe: 39200 },
      { pax: "4 pax", budget: 20800, standard: 25300, deluxe: 35700 },
      { pax: "6 pax", budget: 20200, standard: 24500, deluxe: 34800 },
      { pax: "Extra person", budget: 11200, standard: 13200, deluxe: 15800 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "karnataka-mysore-ooty-3n",
    title: "Mysore & Ooty",
    destinationSlug: "karnataka",
    region: "India",
    duration: "3 nights / 4 days",
    nights: 3,
    cities: ["Mysore", "Ooty"],
    summary: "Mysore's palace and gardens, then the Nilgiri hills around Ooty.",
    image: karnatakaImg,
    priceFrom: 17500,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 17500, standard: 20000, deluxe: 24400 },
      { pax: "4 pax", budget: 15200, standard: 17700, deluxe: 22100 },
      { pax: "6 pax", budget: 14200, standard: 16500, deluxe: 20900 },
      { pax: "Extra person", budget: 9500, standard: 12700, deluxe: 13800 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "karnataka-bangalore-mysore-ooty-5n",
    title: "Bangalore, Mysore & Ooty",
    destinationSlug: "karnataka",
    region: "India",
    duration: "5 nights / 6 days",
    nights: 5,
    cities: ["Bangalore", "Mysore", "Ooty"],
    summary: "City, palace and hill station in a comfortable southern circuit.",
    image: karnatakaImg,
    priceFrom: 21900,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 21900, standard: 25800, deluxe: 32200 },
      { pax: "4 pax", budget: 18500, standard: 22200, deluxe: 28800 },
      { pax: "6 pax", budget: 17100, standard: 20500, deluxe: 27100 },
      { pax: "Extra person", budget: 11100, standard: 13500, deluxe: 15500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "karnataka-coorg-kodaikanal-7n",
    title: "Coorg, Ooty & Kodaikanal",
    destinationSlug: "karnataka",
    region: "India",
    duration: "7 nights / 8 days",
    nights: 7,
    cities: ["Bangalore", "Mysore", "Coorg", "Ooty", "Kodaikanal"],
    summary: "Coffee estates, Nilgiri viewpoints and three of the south's most loved hill towns.",
    image: karnatakaImg,
    priceFrom: 27700,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 27700, standard: 32000, deluxe: 40500 },
      { pax: "4 pax", budget: 23100, standard: 27300, deluxe: 35800 },
      { pax: "6 pax", budget: 20400, standard: 24700, deluxe: 33400 },
      { pax: "Extra person", budget: 12700, standard: 15300, deluxe: 17500 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
  },
  {
    slug: "singapore-thailand-malaysia-9n",
    title: "Singapore, Thailand & Malaysia",
    destinationSlug: "singapore",
    region: "International",
    duration: "9 nights / 10 days",
    nights: 9,
    cities: ["Singapore", "Kuala Lumpur", "Pattaya", "Bangkok"],
    summary: "Three countries in one easy journey — city, coast and culture.",
    image: thailandImg,
    priceFrom: 95000,
    priceUnit: "per person",
    inclusions: internationalInclusions,
    exclusions: internationalExclusions,
    hotels: [
      "Orchard Parade Hotel, Singapore",
      "Vivatel Hotel, Kuala Lumpur",
      "Grand Bella Hotel, Pattaya",
      "Avani Atrium, Bangkok",
    ],
    featured: true,
  },
  {
    slug: "australia-new-zealand-12n",
    title: "Australia & New Zealand Highlights",
    destinationSlug: "australia-new-zealand",
    region: "International",
    duration: "12 nights / 13 days",
    nights: 12,
    cities: [
      "Gold Coast",
      "Cairns",
      "Melbourne",
      "Sydney",
      "Rotorua",
      "Auckland",
      "Queenstown",
      "Christchurch",
    ],
    summary:
      "The big two in one grand southern hemisphere journey, with internal flights included.",
    image: australiaImg,
    priceFrom: 275000,
    priceUnit: "per person",
    inclusions: [
      "Return economy airfare Mumbai to Mumbai",
      "Airfare, airport taxes and visa fees",
      "Baggage allowance as per airline policy",
      "Travel by comfortable AC coach as per itinerary",
      "Entrance fees to all listed sightseeing",
      "Twin-sharing accommodation in comfortable hotels",
      "All meals — breakfast, lunch and dinner as per itinerary",
      "All tips — guide, driver and restaurants",
      "Insurance up to 59 years of age",
      "Internal airfare as mentioned in the itinerary",
    ],
    exclusions: internationalExclusions,
  },
  {
    slug: "usa-east-coast-6n",
    title: "USA East Coast",
    destinationSlug: "usa",
    region: "International",
    duration: "6 nights / 7 days",
    nights: 6,
    cities: ["New York", "Philadelphia", "Niagara Falls", "Washington DC"],
    summary: "New York, Niagara and the capital in one compact east-coast route.",
    image: usaImg,
    priceFrom: 150000,
    priceUnit: "per person",
    inclusions: internationalInclusions,
    exclusions: internationalExclusions,
  },
  {
    slug: "usa-west-coast-6n",
    title: "USA West Coast",
    destinationSlug: "usa",
    region: "International",
    duration: "6 nights / 7 days",
    nights: 6,
    cities: ["Las Vegas", "Los Angeles", "San Francisco"],
    summary: "Desert lights, the Pacific coast and the Golden Gate.",
    image: usaWestImg,
    priceFrom: 197000,
    priceUnit: "per person",
    inclusions: internationalInclusions,
    exclusions: internationalExclusions,
  },
  {
    slug: "dubai-burj-khalifa-3n",
    title: "Dubai with Burj Khalifa",
    destinationSlug: "dubai",
    region: "International",
    duration: "3 nights / 4 days",
    nights: 3,
    cities: ["Dubai"],
    summary: "A short, sharp Dubai break with the Burj Khalifa, desert and marina.",
    image: dubaiImg,
    priceFrom: 60000,
    priceUnit: "per person",
    inclusions: internationalInclusions,
    exclusions: internationalExclusions,
    hotels: ["Grand Excelsior Bur Dubai or similar"],
    featured: true,
  },
  {
    slug: "bali-3n",
    title: "Bali Escape",
    destinationSlug: "bali",
    region: "International",
    duration: "3 nights / 4 days",
    nights: 3,
    cities: ["Ubud", "Kuta"],
    summary: "Rice terraces, temples and beach time in a compact Bali introduction.",
    image: baliImg,
    priceFrom: 50000,
    priceUnit: "per person",
    inclusions: internationalInclusions,
    exclusions: internationalExclusions,
  },
  {
    slug: "european-wonders-12n",
    title: "European Wonders with Jungfraujoch",
    destinationSlug: "europe",
    region: "International",
    duration: "12 nights / 13 days",
    nights: 12,
    cities: [
      "London",
      "Paris",
      "Amsterdam",
      "Cologne",
      "Lucerne",
      "Innsbruck",
      "Padova",
      "Rome",
      "Pisa",
    ],
    summary: "Nine cities, five countries and the Jungfraujoch — a complete first Europe.",
    image: europeImg,
    priceFrom: 190000,
    priceUnit: "per person",
    inclusions: internationalInclusions,
    exclusions: internationalExclusions,
    featured: true,
  },
  {
    slug: "sri-lankan-jewels-5n",
    title: "Sri Lankan Jewels",
    destinationSlug: "sri-lanka",
    region: "International",
    duration: "5 nights / 6 days",
    nights: 5,
    cities: ["Dambulla", "Kandy", "Nuwara Eliya", "Colombo"],
    summary: "The cultural triangle, tea country and Colombo in a week.",
    image: sriLankaImg,
    priceFrom: 65000,
    priceUnit: "per person",
    inclusions: internationalInclusions,
    exclusions: internationalExclusions,
  },
  {
    slug: "winter-in-kashmir-5n",
    title: "Winter in Kashmir",
    destinationSlug: "kashmir",
    region: "India",
    duration: "5 nights / 6 days",
    nights: 5,
    cities: ["Srinagar", "Gulmarg", "Pahalgam"],
    summary:
      "A winter departure across Dal Lake, Gulmarg's snow and Pahalgam's pine valleys — 12–17 December 2026.",
    image: kashmirImg,
    priceFrom: 21500,
    priceUnit: "per person",
    tiers: [
      { pax: "2 pax", budget: 21500, standard: 25800, deluxe: 36000 },
      { pax: "4 pax", budget: 18500, standard: 22800, deluxe: 32900 },
      { pax: "6 pax", budget: 18200, standard: 22000, deluxe: 32000 },
      { pax: "Extra person", budget: 11400, standard: 12800, deluxe: 15200 },
    ],
    inclusions: domesticInclusions,
    exclusions: domesticExclusions,
    hotels: [
      "Hotel Star of Kashmir or similar, Srinagar",
      "Hotel Highland Resort or similar, Pahalgam",
      "Hotel Poshwan or similar, Gulmarg",
    ],
    offer: true,
    featured: true,
  },
];

export const offer = {
  slug: "winter-in-kashmir-5n",
  eyebrow: "Winter departure · December 2026",
  title: "Winter in Kashmir",
  subtitle: "Snow, shikaras and quiet valleys — five nights across Srinagar, Gulmarg and Pahalgam.",
  price: 21500,
  childPrice: 11000,
  dates: "12 – 17 December 2026",
  groupSize: "2 – 6 guests",
  childNote: "Child (5–11 years)",
  seatsNote: "Limited winter departures",
  packageSlug: "winter-in-kashmir-5n",
  includes: [
    "Accommodation in the mentioned hotel or similar",
    "Daily breakfast and dinner",
    "AC vehicle for sightseeing",
    "Driver allowance, toll tax and parking",
  ],
  highlights: [
    "Dal Lake in winter",
    "Gulmarg gondola and snow",
    "Pahalgam's pine valleys",
    "Mughal gardens",
    "Shikara ride on Dal Lake",
    "Kashmiri cuisine and kahwa",
  ],
};

export const clients = [
  "Rotary Club of Mulund",
  "Sudarshan Cargo",
  "Venus Ltd.",
  "Suvarna Jewellers",
  "Patel Developers",
  "LIC of India",
  "Udyami Maharashtra",
  "Uttar Bharti School",
  "Fortis Hospital",
  "Temples Association",
];

export const memberships = ["TAFI", "IRCTC", "ETAA", "Rotary"];

export const faqs = [
  {
    q: "How do I start planning a trip?",
    a: "Send us a short brief through the enquiry form, call us, or WhatsApp us. Tell us where you want to go, your dates, the number of travellers and a rough budget. We will come back with a first route and a clear quote.",
  },
  {
    q: "Are the prices on the website final?",
    a: "Prices shown are starting prices per person and depend on travel dates, hotel category, group size and availability. We confirm the final cost in writing before any booking is made.",
  },
  {
    q: "Do you handle visas and passports?",
    a: "Yes. We assist with passport applications and renewals, visa documentation, appointments and travel insurance. Visa approval is always at the discretion of the concerned authority.",
  },
  {
    q: "Can you customise a package?",
    a: "Every itinerary can be customised — extend a stay, change hotels, add a city, travel privately or join a small group. We build the trip around your requirements.",
  },
  {
    q: "Do you work with corporate groups?",
    a: "Yes. We handle conferences, conventions, incentive tours, offsites and team-building events, including flights, stays, transport and on-ground coordination.",
  },
  {
    q: "What are your payment and cancellation terms?",
    a: "Bookings are confirmed after the required advance and supplier confirmation. Cancellation and refund terms follow the applicable airline, hotel and supplier policies, and are shared in writing with every quote.",
  },
];

export const whyUs = [
  {
    title: "A neutral travel partner",
    body: "We work for the travel trade and do not compete with our customers. Our recommendations stay honest.",
  },
  {
    title: "Genuinely personal service",
    body: "Every client gets an account manager and a dedicated operations consultant who knows the file.",
  },
  {
    title: "Worldwide connections",
    body: "A network of representatives and contracted suppliers across territories, with rates loaded centrally.",
  },
  {
    title: "One team, end to end",
    body: "Flights, stays, visas, transfers and on-ground support handled by one accountable team.",
  },
];
