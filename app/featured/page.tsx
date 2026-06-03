"use client";

import Navbar from "../../components/Navbar";
import { useRouter } from "next/navigation";

export default function Featured() {
  const router = useRouter();

  const featured = [
    {
      id: 1,
      title: "Kedarnath Spiritual Tour",
      location: "Uttarakhand, India",
      duration: "5 Days",
      price: "₹15,000",
      rating: 4.8,
      reviews: 124,
      badge: "🏆 Top Rated",
      badgeColor: "bg-yellow-500",
      description: "A divine journey to the sacred Kedarnath temple nestled in the Himalayas.",
      image: "https://tse2.mm.bing.net/th/id/OIP.cA8xDkmWwjJPdms1UYvI1gHaEo?pid=Api&P=0&h=180",
    },
    {
      id: 3,
      title: "Dubai Luxury Tour",
      location: "UAE",
      duration: "4 Days",
      price: "₹65,000",
      rating: 4.9,
      reviews: 210,
      badge: "🔥 Most Popular",
      badgeColor: "bg-red-500",
      description: "Experience world-class luxury, the Burj Khalifa and desert safaris.",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&auto=format&fit=crop",
    },
    {
      id: 6,
      title: "Bali International Escape",
      location: "Bali, Indonesia",
      duration: "5 Days",
      price: "₹55,000",
      rating: 4.9,
      reviews: 189,
      badge: "✨ Editor's Pick",
      badgeColor: "bg-purple-500",
      description: "Tropical temples, lush rice terraces and stunning ocean sunsets.",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "Kashmir Valley Tour",
      location: "Kashmir, India",
      duration: "7 Days",
      price: "₹22,000",
      rating: 4.8,
      reviews: 155,
      badge: "❄️ Seasonal Special",
      badgeColor: "bg-blue-500",
      description: "Heaven on earth — Dal Lake, houseboat stays and snow-capped peaks.",
      image: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?w=600&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Manali Nature Escape",
      location: "Himachal, India",
      duration: "6 Days",
      price: "₹18,000",
      rating: 4.6,
      reviews: 98,
      badge: "🌿 Nature Special",
      badgeColor: "bg-green-500",
      description: "Scenic valleys, Rohtang Pass and peaceful riverside camps.",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "Rishikesh Adventure Camp",
      location: "Uttarakhand, India",
      duration: "3 Days",
      price: "₹8,500",
      rating: 4.7,
      reviews: 76,
      badge: "⚡ Best Value",
      badgeColor: "bg-orange-500",
      description: "Thrilling white water rafting, bungee jumping and yoga retreats.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-white border-b px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900">Featured Packages</h1>
          <p className="text-gray-500 mt-1">Hand-picked top rated tours loved by thousands of travelers</p>
        </div>
      </section>

      <section className="bg-blue-600 text-white py-4 px-8">
        <div className="max-w-7xl mx-auto flex justify-center gap-16 text-center">
          <div><p className="text-xl font-bold">500+</p><p className="text-blue-100 text-xs">Tour Packages</p></div>
          <div><p className="text-xl font-bold">120+</p><p className="text-blue-100 text-xs">Verified Agencies</p></div>
          <div><p className="text-xl font-bold">50K+</p><p className="text-blue-100 text-xs">Happy Travelers</p></div>
          <div><p className="text-xl font-bold">200+</p><p className="text-blue-100 text-xs">Destinations</p></div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-8 py-8 pb-16">
        {featured.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow hover:shadow-lg transition duration-300 overflow-hidden group cursor-pointer"
          >
            <div className="relative overflow-hidden h-44">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
              />
              <span className={`absolute top-3 left-3 ${item.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
                {item.badge}
              </span>
            </div>
            <div className="p-4">
              <h2 className="text-base font-bold text-gray-900">{item.title}</h2>
              <p className="text-gray-400 text-xs mt-1">{item.description}</p>
              <p className="text-gray-500 text-xs mt-2">📍 {item.location}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-gray-400 text-xs">⏱ {item.duration}</span>
                <span className="text-yellow-500 text-xs">⭐ {item.rating} ({item.reviews} reviews)</span>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <p className="text-blue-600 font-bold text-lg">{item.price}</p>
                <button
                  className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-700 transition"
                  onClick={() => router.push(`/packages/${item.id}`)}
                >
                  View Details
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
