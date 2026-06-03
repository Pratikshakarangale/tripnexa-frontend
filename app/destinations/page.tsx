"use client";

import Navbar from "../../components/Navbar";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Destinations() {
  const [activeFilter, setActiveFilter] = useState("All");
  const router = useRouter();

  const filters = ["All", "India", "International", "Hill Stations", "Beaches"];

  const destinations = [
    {
      id: 1,
      name: "Taj Mahal, Agra",
      country: "India",
      category: "India",
      description: "One of the seven wonders of the world.",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&auto=format&fit=crop",
      packages: 12,
    },
    {
      id: 2,
      name: "Kashmir Valley",
      country: "India",
      category: "Hill Stations",
      description: "Paradise on earth with stunning landscapes.",
      image: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?w=600&auto=format&fit=crop",
      packages: 8,
    },
    {
      id: 3,
      name: "Goa Beaches",
      country: "India",
      category: "Beaches",
      description: "Sun, sand and vibrant nightlife.",
      image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600&auto=format&fit=crop",
      packages: 15,
    },
    {
      id: 4,
      name: "Dubai",
      country: "UAE",
      category: "International",
      description: "Luxury, skyscrapers and desert adventures.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop",
      packages: 10,
    },
    {
      id: 5,
      name: "Bali",
      country: "Indonesia",
      category: "International",
      description: "Tropical paradise with temples and rice fields.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop",
      packages: 9,
    },
    {
      id: 6,
      name: "Manali",
      country: "India",
      category: "Hill Stations",
      description: "Snow-capped peaks and adventure sports.",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&auto=format&fit=crop",
      packages: 11,
    },
    {
      id: 7,
      name: "Kedarnath",
      country: "India",
      category: "India",
      description: "Sacred Himalayan temple and spiritual journey.",
      image: "https://tse2.mm.bing.net/th/id/OIP.cA8xDkmWwjJPdms1UYvI1gHaEo?pid=Api&P=0&h=180",
      packages: 6,
    },
    {
      id: 8,
      name: "Thailand",
      country: "Thailand",
      category: "International",
      description: "Exotic temples, beaches and street food.",
      image: "https://tse4.mm.bing.net/th/id/OIP.5t6ip3kefQ8e3tgsqD_DoQHaEK?pid=Api&P=0&h=180",
      packages: 14,
    },
  ];

  const filtered = destinations.filter(
    (d) => activeFilter === "All" || d.category === activeFilter
  );

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-white border-b px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900">Popular Destinations</h1>
          <p className="text-gray-500 mt-1">Explore top destinations across India and the world</p>
        </div>
      </section>

      <section className="bg-white border-b px-8 py-4 sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex gap-3 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                activeFilter === f
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-600 border-gray-300 hover:border-blue-400 hover:text-blue-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8 pt-6 pb-2">
        <p className="text-gray-500 text-sm">
          Showing <span className="font-semibold text-gray-800">{filtered.length}</span> destinations
        </p>
      </div>

      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-8 py-4 pb-16">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition duration-300 overflow-hidden group cursor-pointer"
          >
            <div className="relative overflow-hidden h-40">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
              />
              <span className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full">
                {item.country}
              </span>
            </div>
            <div className="p-4">
              <h2 className="text-sm font-bold text-gray-900">{item.name}</h2>
              <p className="text-gray-500 text-xs mt-1">{item.description}</p>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <span className="text-blue-600 text-xs font-medium">{item.packages} Packages</span>
                <button
                  className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-700 transition"
                  onClick={() => router.push(`/destinations/${item.id}`)}
                >
                  Explore
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      <footer className="bg-black text-white py-8 text-center">
        <p>© 2026 TripNexa • Smart Travel Planning Platform</p>
      </footer>
    </main>
  );
}
