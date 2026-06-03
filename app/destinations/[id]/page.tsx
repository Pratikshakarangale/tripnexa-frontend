"use client";

import Navbar from "../../../components/Navbar";
import { useParams, useRouter } from "next/navigation";

const destinations = [
  {
    id: 1,
    name: "Taj Mahal, Agra",
    country: "India",
    category: "India",
    description: "One of the seven wonders of the world, the Taj Mahal is a breathtaking white marble mausoleum built by Emperor Shah Jahan in memory of his beloved wife Mumtaz Mahal. A UNESCO World Heritage Site and symbol of eternal love.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800&auto=format&fit=crop",
    packages: 12,
    bestTime: "October – March",
    language: "Hindi, English",
    currency: "INR (₹)",
    highlights: ["Taj Mahal sunrise view", "Agra Fort exploration", "Mehtab Bagh gardens", "Local Petha sweet shopping", "Fatehpur Sikri day trip"],
    relatedPackageIds: [1, 5],
  },
  {
    id: 2,
    name: "Kashmir Valley",
    country: "India",
    category: "Hill Stations",
    description: "Often called Paradise on Earth, the Kashmir Valley is a jewel in the Himalayas. Dal Lake with its iconic houseboats, the meadows of Gulmarg, and the stunning Pahalgam Valley make this one of India's most beloved destinations.",
    image: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?w=600&auto=format&fit=crop",
    packages: 8,
    bestTime: "April – June, Sept – Oct",
    language: "Kashmiri, Urdu, Hindi",
    currency: "INR (₹)",
    highlights: ["Dal Lake shikara ride", "Gulmarg gondola", "Pahalgam valley trek", "Mughal Gardens", "Houseboat stay experience"],
    relatedPackageIds: [5],
  },
  {
    id: 3,
    name: "Goa Beaches",
    country: "India",
    category: "Beaches",
    description: "Goa is India's beach paradise — golden sands, turquoise water, vibrant nightlife, Portuguese architecture, and fresh seafood. Whether you seek party beaches or peaceful coves, Goa has something for every traveler.",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop",
    packages: 15,
    bestTime: "November – February",
    language: "Konkani, English, Hindi",
    currency: "INR (₹)",
    highlights: ["Baga & Calangute Beach", "Old Goa churches", "Dudhsagar waterfall", "Water sports & parasailing", "Night markets & seafood"],
    relatedPackageIds: [],
  },
  {
    id: 4,
    name: "Dubai",
    country: "UAE",
    category: "International",
    description: "Dubai is a city of superlatives — the world's tallest building, the largest mall, artificial islands, and luxury beyond imagination. Yet amid the modern marvels lies a rich Arabian heritage waiting to be explored.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop",
    packages: 10,
    bestTime: "November – March",
    language: "Arabic, English",
    currency: "AED (dirham)",
    highlights: ["Burj Khalifa observation deck", "Desert safari", "Dubai Mall & fountain", "Gold Souk & Spice Souk", "Palm Jumeirah & Atlantis"],
    relatedPackageIds: [3],
  },
  {
    id: 5,
    name: "Bali",
    country: "Indonesia",
    category: "International",
    description: "Bali is a magical island of temples, terraced rice paddies, volcanic mountains, and pristine beaches. The Balinese culture — with its elaborate ceremonies, traditional dance, and warm people — makes it truly unforgettable.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
    packages: 9,
    bestTime: "April – October",
    language: "Balinese, Indonesian, English",
    currency: "IDR (Rupiah)",
    highlights: ["Ubud rice terraces", "Tanah Lot temple sunset", "Kuta & Seminyak beaches", "Monkey Forest Sanctuary", "Traditional Balinese spa"],
    relatedPackageIds: [6],
  },
  {
    id: 6,
    name: "Manali",
    country: "India",
    category: "Hill Stations",
    description: "Nestled in the Kullu Valley of Himachal Pradesh, Manali is a hill station surrounded by snow-capped peaks and lush forests. It's a gateway to adventure sports, road trips to Leh-Ladakh, and peaceful Himalayan retreats.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&auto=format&fit=crop",
    packages: 11,
    bestTime: "October – June",
    language: "Hindi, Manali dialect",
    currency: "INR (₹)",
    highlights: ["Rohtang Pass snow", "Solang Valley cable car", "Hadimba Devi temple", "Old Manali cafes", "Beas River rafting"],
    relatedPackageIds: [2],
  },
  {
    id: 7,
    name: "Kedarnath",
    country: "India",
    category: "India",
    description: "Kedarnath is one of the holiest Hindu shrines, dedicated to Lord Shiva, situated at 3,583 metres in the Garhwal Himalayas. The temple, believed to be over 1,200 years old, sits against a dramatic backdrop of snow-covered peaks.",
    image: "https://tse2.mm.bing.net/th/id/OIP.cA8xDkmWwjJPdms1UYvI1gHaEo?pid=Api&P=0&h=180",
    packages: 6,
    bestTime: "May – June, Sept – Oct",
    language: "Hindi, Garhwali",
    currency: "INR (₹)",
    highlights: ["Kedarnath temple darshan", "Panoramic Himalayan views", "Gaurikund hot springs", "Vasuki Tal trek", "Bhairavnath temple"],
    relatedPackageIds: [1],
  },
  {
    id: 8,
    name: "Thailand",
    country: "Thailand",
    category: "International",
    description: "Thailand enchants with golden Buddhist temples, vibrant street food scenes, paradise islands, bustling night markets, and warm smiles. From Bangkok's skyline to Chiang Mai's forests and Phuket's beaches, it's a world of contrasts.",
    image: "https://tse4.mm.bing.net/th/id/OIP.5t6ip3kefQ8e3tgsqD_DoQHaEK?pid=Api&P=0&h=180",
    packages: 14,
    bestTime: "November – April",
    language: "Thai, English (tourist areas)",
    currency: "THB (Baht)",
    highlights: ["Grand Palace Bangkok", "Phi Phi Island cruise", "Chiang Mai temples", "Floating markets", "Thai street food & cooking class"],
    relatedPackageIds: [],
  },
];

export default function DestinationDetail() {
  const { id } = useParams();
  const router = useRouter();
  const dest = destinations.find((d) => d.id === Number(id));

  if (!dest) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-10">
          <p className="text-6xl mb-4">🗺️</p>
          <h2 className="text-2xl font-bold text-gray-700">Destination not found</h2>
          <button onClick={() => router.push("/destinations")} className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Browse All Destinations
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="flex justify-between items-center px-10 py-4 bg-white shadow sticky top-0 z-50">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-blue-600">
          <img src="/logo.png" alt="TripNexa" className="h-8 w-8 object-contain" />
          TripNexa
        </h1>
        <div className="flex gap-8 font-medium text-gray-800">
          <a href="/" className="hover:text-blue-600 transition">Home</a>
          <a href="/explore-packages" className="hover:text-blue-600 transition">Explore Packages</a>
          <a href="/destinations" className="text-blue-600 font-bold border-b-2 border-blue-600">Destinations</a>
          <a href="/featured" className="hover:text-blue-600 transition">Featured</a>
        </div>
        <div className="flex gap-4 items-center">
          <a href="/login" className="text-gray-800 hover:text-blue-600">Sign In</a>
          <a href="/signup" className="bg-blue-600 px-4 py-2 rounded-lg text-white hover:bg-blue-700 transition">Get Started</a>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-8 pt-6 text-sm text-gray-500">
        <span className="cursor-pointer hover:text-blue-600" onClick={() => router.push("/destinations")}>Destinations</span>
        <span className="mx-2">›</span>
        <span className="text-gray-800 font-medium">{dest.name}</span>
      </div>

      <div className="max-w-6xl mx-auto px-8 mt-4">
        <div className="relative rounded-2xl overflow-hidden h-80">
          <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <span className="bg-black/50 text-xs font-semibold px-3 py-1 rounded-full">{dest.country}</span>
            <h1 className="text-3xl font-bold mt-2">{dest.name}</h1>
            <p className="text-white/80 mt-1">{dest.packages} packages available</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-3">About {dest.name}</h2>
            <p className="text-gray-600 leading-relaxed">{dest.description}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Top Highlights</h2>
            <ul className="space-y-2">
              {dest.highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                  <span className="text-blue-500 text-base">📌</span>
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-center">
            <h2 className="text-lg font-bold text-gray-900 mb-1">{dest.packages} Packages Available</h2>
            <p className="text-gray-500 text-sm mb-4">Find the perfect tour for {dest.name}</p>
            <button
              className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
              onClick={() => router.push("/explore-packages")}
            >
              Browse All Packages →
            </button>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
            <h2 className="text-base font-bold text-gray-900 mb-4">Quick Info</h2>
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b pb-3">
                <span className="text-gray-500">Country</span>
                <span className="font-medium text-gray-800">{dest.country}</span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="text-gray-500">Category</span>
                <span className="font-medium text-gray-800">{dest.category}</span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="text-gray-500">Best Time</span>
                <span className="font-medium text-gray-800 text-right">{dest.bestTime}</span>
              </div>
              <div className="flex justify-between border-b pb-3">
                <span className="text-gray-500">Language</span>
                <span className="font-medium text-gray-800 text-right">{dest.language}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Currency</span>
                <span className="font-medium text-gray-800">{dest.currency}</span>
              </div>
            </div>
            <button
              className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition text-sm"
              onClick={() => router.push("/explore-packages")}
            >
              View Packages for {dest.name.split(",")[0]}
            </button>
          </div>
        </div>
      </div>

      <footer className="bg-black text-white py-8 text-center mt-4">
        <p>© 2026 TripNexa • Smart Travel Planning Platform</p>
      </footer>
    </main>
  );
}
