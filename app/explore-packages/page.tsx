"use client";

import Navbar from "../../components/Navbar";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ExplorePackages() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const router = useRouter();

  const categories = ["All", "Spiritual", "Nature", "Adventure", "International"];

  const packages = [
    {
      id: 1,
      title: "Kedarnath Spiritual Tour",
      location: "Uttarakhand, India",
      duration: "5 Days",
      price: "₹15,000",
      category: "Spiritual",
      rating: 4.8,
      reviews: 124,
      image: "https://tse2.mm.bing.net/th/id/OIP.cA8xDkmWwjJPdms1UYvI1gHaEo?pid=Api&P=0&h=180",
    },
    {
      id: 2,
      title: "Manali Nature Escape",
      location: "Himachal, India",
      duration: "6 Days",
      price: "₹18,000",
      category: "Nature",
      rating: 4.6,
      reviews: 98,
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Dubai Luxury Tour",
      location: "UAE",
      duration: "4 Days",
      price: "₹65,000",
      category: "International",
      rating: 4.9,
      reviews: 210,
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Rishikesh Adventure Camp",
      location: "Uttarakhand, India",
      duration: "3 Days",
      price: "₹8,500",
      category: "Adventure",
      rating: 4.7,
      reviews: 76,
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "Kashmir Valley Tour",
      location: "Kashmir, India",
      duration: "7 Days",
      price: "₹22,000",
      category: "Nature",
      rating: 4.8,
      reviews: 155,
      image: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?w=600&auto=format&fit=crop",
    },
    {
      id: 6,
      title: "Bali International Escape",
      location: "Bali, Indonesia",
      duration: "5 Days",
      price: "₹55,000",
      category: "International",
      rating: 4.9,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop",
    },
  ];

  const filteredPackages = packages.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-white border-b px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900">Explore Packages</h1>
          <p className="text-gray-500 mt-1">Discover spiritual, nature, adventure & international trips</p>
        </div>
      </section>

      <section className="bg-white border-b px-8 py-4 sticky top-16 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 items-center">
          <div className="flex w-full md:w-96 border border-gray-300 rounded-xl overflow-hidden shadow-sm">
            <input
              placeholder="🔍  Search destinations..."
              className="flex-1 px-4 py-2.5 text-black outline-none text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="bg-blue-600 text-white px-5 text-sm font-semibold hover:bg-blue-700 transition">
              Search
            </button>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white text-gray-600 border-gray-300 hover:border-blue-400 hover:text-blue-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8 pt-6 pb-2">
        <p className="text-gray-500 text-sm">
          Showing <span className="font-semibold text-gray-800">{filteredPackages.length}</span> packages
          {activeCategory !== "All" && <span> in <span className="text-blue-600 font-semibold">{activeCategory}</span></span>}
          {search && <span> for <span className="text-blue-600 font-semibold">"{search}"</span></span>}
        </p>
      </div>

      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-8 py-4 pb-16">
        {filteredPackages.length === 0 ? (
          <div className="col-span-4 text-center py-20">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-xl font-semibold text-gray-700">No packages found</p>
            <p className="text-gray-400 mt-2">Try a different search or category</p>
          </div>
        ) : (
          filteredPackages.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow hover:shadow-lg transition duration-300 overflow-hidden group cursor-pointer"
            >
              <div className="relative overflow-hidden h-40">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                  {item.category}
                </span>
              </div>
              <div className="p-4">
                <h2 className="text-sm font-bold text-gray-900 leading-tight">{item.title}</h2>
                <p className="text-gray-500 text-xs mt-1">📍 {item.location}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-gray-400 text-xs">⏱ {item.duration}</span>
                  <span className="text-yellow-500 text-xs">⭐ {item.rating} ({item.reviews})</span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                  <p className="text-blue-600 font-bold text-base">{item.price}</p>
                  <button
                    className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-700 transition"
                    onClick={() => router.push(`/packages/${item.id}`)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </section>

      <footer className="bg-black text-white py-8 text-center">
        <p>© 2026 TripNexa • Smart Travel Planning Platform</p>
      </footer>
    </main>
  );
}
