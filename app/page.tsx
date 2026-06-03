"use client";

import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen">

      <Navbar />

      {/* Hero Section */}
      <section
        className="h-[550px] flex flex-col justify-center items-center text-center text-white"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h2 className="text-5xl font-bold">Explore the World</h2>
        <h3 className="text-4xl text-blue-300 font-bold mt-2">Without Surprises</h3>
        <p className="mt-4 max-w-xl">
          Transparent pricing, verified agencies, genuine reviews.
          Book tour packages across India and internationally.
        </p>
        <div className="flex bg-white rounded-full overflow-hidden mt-8 w-[500px]">
          <input
            className="flex-1 p-3 text-black outline-none"
            placeholder="Search destinations, packages..."
          />
          <button
            className="bg-blue-600 px-6 text-white"
            onClick={() => router.push("/explore-packages")}
          >
            Search
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-900 text-white py-10 flex justify-center gap-16">
        <div className="text-center"><h3 className="text-3xl font-bold">500+</h3><p>Tour Packages</p></div>
        <div className="text-center"><h3 className="text-3xl font-bold">120+</h3><p>Verified Agencies</p></div>
        <div className="text-center"><h3 className="text-3xl font-bold">50K+</h3><p>Happy Travelers</p></div>
        <div className="text-center"><h3 className="text-3xl font-bold">200+</h3><p>Destinations</p></div>
      </section>

      {/* Browse by Category */}
      <section className="py-20 bg-white">
        <h2 className="text-4xl font-bold text-center mb-10 text-gray-900">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-10">
          {[
            { title: "Spiritual", places: "Varanasi • Kedarnath • Tirupati", img: "https://tse4.mm.bing.net/th/id/OIP.0k8_s5knvAysFkMw1aaxwwHaFj?pid=Api&P=0&h=180" },
            { title: "Nature", places: "Manali • Kashmir • Munnar", img: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429" },
            { title: "Adventure", places: "Ladakh • Rishikesh • Spiti", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" },
            { title: "International", places: "Dubai • Bali • Thailand", img: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1" }
          ].map((item, i) => (
            <a href="/explore-packages" key={i}>
              <div className="relative group rounded-2xl overflow-hidden shadow-lg cursor-pointer">
                <img src={item.img} className="h-64 w-full object-cover transform group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="text-sm opacity-90">{item.places}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Featured Packages</h2>
        <div className="grid grid-cols-3 gap-8 px-16">
          {[
            { id: 1, title: "Kedarnath Spiritual Tour", sub: "5 Days • Uttarakhand", price: "₹15,000", img: "https://tse2.mm.bing.net/th/id/OIP.cA8xDkmWwjJPdms1UYvI1gHaEo?pid=Api&P=0&h=180" },
            { id: 2, title: "Manali Nature Escape", sub: "6 Days • Himachal", price: "₹18,000", img: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&auto=format&fit=crop" },
            { id: 3, title: "Dubai Luxury Tour", sub: "4 Days • UAE", price: "₹65,000", img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1000&auto=format&fit=crop" },
          ].map((pkg) => (
            <div key={pkg.id} className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition duration-300">
              <img src={pkg.img} className="h-48 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-900">{pkg.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{pkg.sub}</p>
                <div className="mt-3 flex justify-between items-center">
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">{pkg.price}</span>
                  <button
                    className="text-blue-600 text-sm font-medium hover:underline"
                    onClick={() => router.push(`/packages/${pkg.id}`)}
                  >
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-10 text-gray-900">Popular Destinations</h2>
        <div className="grid grid-cols-4 gap-6 px-16">
          <img src="https://images.unsplash.com/photo-1593696140826-c58b021acf8b" className="rounded-xl h-56 object-cover w-full" />
          <img src="https://images.unsplash.com/photo-1548013146-72479768bada" className="rounded-xl h-56 object-cover w-full" />
          <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c" className="rounded-xl h-56 object-cover w-full" />
          <img src="https://images.unsplash.com/photo-1537996194471-e657df975ab4" className="rounded-xl h-56 object-cover w-full" />
        </div>
      </section>

      {/* Why Choose TripNexa */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose TripNexa</h2>
        <div className="grid grid-cols-4 gap-10 px-16 text-center">
          <div><h3 className="font-bold text-lg">Verified Agencies</h3><p className="text-gray-500">Only trusted travel partners.</p></div>
          <div><h3 className="font-bold text-lg">Transparent Pricing</h3><p className="text-gray-500">No hidden charges.</p></div>
          <div><h3 className="font-bold text-lg">Global Destinations</h3><p className="text-gray-500">India + International tours.</p></div>
          <div><h3 className="font-bold text-lg">Trusted Reviews</h3><p className="text-gray-500">Real traveler feedback.</p></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-10 text-center">
        <p>© 2026 TripNexa • Smart Travel Planning Platform</p>
      </footer>

    </main>
  );
}