"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Navbar from "../../../components/Navbar";

const packages = [
  {
    id: 1,
    title: "Kedarnath Spiritual Tour",
    location: "Uttarakhand, India",
    duration: "5 Days",
    price: "₹15,000",
    priceNum: 15000,
    category: "Spiritual",
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop",
    description: "A divine journey to the sacred Kedarnath temple nestled in the Himalayas. This spiritual tour takes you through breathtaking mountain scenery, ancient temples, and the holy Mandakini river.",
    highlights: ["Kedarnath Temple darshan", "Gaurikund hot springs", "Helicopter option available", "Experienced spiritual guide", "All meals included"],
    includes: ["Accommodation (4 nights)", "All meals", "Transport from Haridwar", "Guide", "Entry permits"],
    itinerary: [
      { day: 1, title: "Arrival at Haridwar", desc: "Arrive at Haridwar, evening Ganga Aarti at Har Ki Pauri." },
      { day: 2, title: "Haridwar to Gaurikund", desc: "Drive to Gaurikund via Rudraprayag and Sonprayag." },
      { day: 3, title: "Trek to Kedarnath", desc: "14 km trek or helicopter ride to Kedarnath temple." },
      { day: 4, title: "Kedarnath Darshan", desc: "Early morning darshan at the temple, explore surroundings." },
      { day: 5, title: "Return Journey", desc: "Return trek and drive back to Haridwar." },
    ],
  },
  {
    id: 2,
    title: "Manali Nature Escape",
    location: "Himachal, India",
    duration: "6 Days",
    price: "₹18,000",
    priceNum: 18000,
    category: "Nature",
    rating: 4.6,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&auto=format&fit=crop",
    description: "Experience the majestic beauty of Manali — snow-capped peaks, lush valleys, the famous Rohtang Pass, and serene riverside camps.",
    highlights: ["Rohtang Pass snow experience", "Solang Valley cable car", "Old Manali market walk", "Riverside camping", "Local Himachali cuisine"],
    includes: ["Accommodation (5 nights)", "Breakfast & dinner", "Volvo bus from Delhi", "Local sightseeing", "Camp bonfire"],
    itinerary: [
      { day: 1, title: "Delhi to Manali (overnight bus)", desc: "Board the Volvo bus from Delhi in the evening." },
      { day: 2, title: "Arrive Manali, rest", desc: "Check in, explore Mall Road and old Manali." },
      { day: 3, title: "Rohtang Pass", desc: "Full-day trip to Rohtang Pass, snow activities." },
      { day: 4, title: "Solang Valley", desc: "Cable car ride, paragliding option, Hadimba temple." },
      { day: 5, title: "Riverside Camp", desc: "Camp along Beas river, bonfire and stargazing." },
      { day: 6, title: "Return to Delhi", desc: "Morning departure, overnight bus back to Delhi." },
    ],
  },
  {
    id: 3,
    title: "Dubai Luxury Tour",
    location: "UAE",
    duration: "4 Days",
    price: "₹65,000",
    priceNum: 65000,
    category: "International",
    rating: 4.9,
    reviews: 210,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&auto=format&fit=crop",
    description: "Experience world-class luxury in Dubai — the Burj Khalifa, desert safaris, gold souk, and pristine beaches.",
    highlights: ["Burj Khalifa 124th floor visit", "Desert safari with BBQ dinner", "Dubai Mall & fountain show", "Gold and Spice Souk", "Dhow cruise dinner"],
    includes: ["4-star hotel (3 nights)", "All transfers", "Dubai city tour", "Desert safari", "Dhow cruise dinner"],
    itinerary: [
      { day: 1, title: "Arrive Dubai", desc: "Airport pickup, hotel check-in, evening at Dubai Mall." },
      { day: 2, title: "City Tour", desc: "Burj Khalifa, Gold Souk, Jumeirah Beach, Blue Mosque." },
      { day: 3, title: "Desert Safari", desc: "Dune bashing, camel riding, BBQ dinner under the stars." },
      { day: 4, title: "Departure", desc: "Morning at leisure, airport drop." },
    ],
  },
  {
    id: 4,
    title: "Rishikesh Adventure Camp",
    location: "Uttarakhand, India",
    duration: "3 Days",
    price: "₹8,500",
    priceNum: 8500,
    category: "Adventure",
    rating: 4.7,
    reviews: 76,
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&auto=format&fit=crop",
    description: "Thrilling white water rafting on the Ganges, bungee jumping, yoga at sunrise, and camping under the stars.",
    highlights: ["16 km Ganges white water rafting", "Bungee jumping (83 m)", "Sunrise yoga session", "Cliff jumping", "Campfire & music night"],
    includes: ["2 nights camping", "All meals", "Rafting gear", "Adventure activities", "Yoga session"],
    itinerary: [
      { day: 1, title: "Arrive & Camp Setup", desc: "Check in to camp, evening cliff jumping, campfire." },
      { day: 2, title: "Adventure Day", desc: "Morning rafting 16 km, bungee jumping, body surfing." },
      { day: 3, title: "Yoga & Departure", desc: "Sunrise yoga, breakfast, check-out." },
    ],
  },
  {
    id: 5,
    title: "Kashmir Valley Tour",
    location: "Kashmir, India",
    duration: "7 Days",
    price: "₹22,000",
    priceNum: 22000,
    category: "Nature",
    rating: 4.8,
    reviews: 155,
    image: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?w=800&auto=format&fit=crop",
    description: "Heaven on earth — Dal Lake shikara rides, houseboat stays, Mughal gardens, Gulmarg snow, and the warm hospitality of Kashmir.",
    highlights: ["Dal Lake shikara ride", "Houseboat stay", "Gulmarg gondola ride", "Pahalgam valley walk", "Mughal Gardens visit"],
    includes: ["Accommodation (6 nights)", "All meals", "Flights (Delhi-Srinagar)", "All sightseeing", "Houseboat night"],
    itinerary: [
      { day: 1, title: "Arrive Srinagar", desc: "Airport pickup, houseboat check-in, evening shikara." },
      { day: 2, title: "Srinagar City", desc: "Mughal Gardens, local markets, Dal Lake." },
      { day: 3, title: "Gulmarg", desc: "Gondola ride, snow activities (seasonal)." },
      { day: 4, title: "Pahalgam", desc: "Betaab Valley, Aru Valley, river walk." },
      { day: 5, title: "Sonmarg", desc: "Glacier visit, pony rides, scenic meadows." },
      { day: 6, title: "Leisure Day", desc: "Shopping, local cuisine, free time." },
      { day: 7, title: "Departure", desc: "Morning flight back to Delhi." },
    ],
  },
  {
    id: 6,
    title: "Bali International Escape",
    location: "Bali, Indonesia",
    duration: "5 Days",
    price: "₹55,000",
    priceNum: 55000,
    category: "International",
    rating: 4.9,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&auto=format&fit=crop",
    description: "Tropical temples, lush rice terraces, stunning ocean sunsets, and Balinese culture.",
    highlights: ["Tanah Lot temple sunset", "Ubud rice terraces", "Kuta Beach surfing", "Balinese spa & massage", "Monkey Forest Sanctuary"],
    includes: ["4-star resort (4 nights)", "Daily breakfast", "Flights (Mumbai-Bali)", "Airport transfers", "Half-day city tour"],
    itinerary: [
      { day: 1, title: "Arrive Bali", desc: "Airport pickup, resort check-in, evening at Kuta Beach." },
      { day: 2, title: "Ubud Day", desc: "Rice terraces, Monkey Forest, Ubud market." },
      { day: 3, title: "Temple Trail", desc: "Tanah Lot, Uluwatu temple, Kecak fire dance." },
      { day: 4, title: "Beach & Spa", desc: "Water sports, Balinese massage, sunset cocktails." },
      { day: 5, title: "Departure", desc: "Morning at leisure, airport drop." },
    ],
  },
];

export default function PackageDetail() {
  const { id } = useParams();
  const router = useRouter();
  const pkg = packages.find((p) => p.id === Number(id));

  const [user, setUser] = useState<any>(null);
  const [showBookModal, setShowBookModal] = useState(false);
  const [showEnquireModal, setShowEnquireModal] = useState(false);
  const [bookForm, setBookForm] = useState({ name: "", phone: "", date: "", travelers: "1" });
  const [enquireForm, setEnquireForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [bookSubmitted, setBookSubmitted] = useState(false);
  const [enquireSubmitted, setEnquireSubmitted] = useState(false);
  const [bookLoading, setBookLoading] = useState(false);
  const [bookError, setBookError] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  // Handle Book Now click — check login first
  const handleBookNowClick = () => {
    if (!user) {
      // Not logged in — redirect to login
      router.push("/login");
      return;
    }
    if (user.role !== "USER") {
      alert("Only travelers can book packages.");
      return;
    }
    setShowBookModal(true);
    setBookSubmitted(false);
    setBookError("");
  };

  // Submit booking to Django backend
  async function handleBookSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBookLoading(true);
    setBookError("");
    try {
      const token = localStorage.getItem("access_token");
      const res = await fetch("http://127.0.0.1:8000/api/bookings/create/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          package_id: pkg?.id,
          package_title: pkg?.title,
          travel_date: bookForm.date,
          travelers: Number(bookForm.travelers),
          phone: bookForm.phone,
          total_price: (pkg?.priceNum || 0) * Number(bookForm.travelers),
        }),
      });
      if (res.ok) {
        setBookSubmitted(true);
      } else {
        const data = await res.json();
        setBookError(data.error || "Booking failed. Please try again.");
      }
    } catch {
      setBookError("Could not connect to server. Please try again.");
    } finally {
      setBookLoading(false);
    }
  }

  function handleEnquireSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEnquireSubmitted(true);
  }

  if (!pkg) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center text-center p-10">
          <p className="text-6xl mb-4">🔍</p>
          <h2 className="text-2xl font-bold text-gray-700">Package not found</h2>
          <button onClick={() => router.push("/explore-packages")} className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Browse All Packages
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-8 pt-6 text-sm text-gray-500">
        <span className="cursor-pointer hover:text-blue-600" onClick={() => router.push("/explore-packages")}>Explore Packages</span>
        <span className="mx-2">›</span>
        <span className="text-gray-800 font-medium">{pkg.title}</span>
      </div>

      {/* Hero Image */}
      <div className="max-w-6xl mx-auto px-8 mt-4">
        <div className="relative rounded-2xl overflow-hidden h-80">
          <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <span className="bg-blue-600 text-xs font-semibold px-3 py-1 rounded-full">{pkg.category}</span>
            <h1 className="text-3xl font-bold mt-2">{pkg.title}</h1>
            <p className="text-white/80 mt-1">📍 {pkg.location} &nbsp;|&nbsp; ⏱ {pkg.duration}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-8 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left: Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center gap-4">
            <span className="text-yellow-500 text-lg font-bold">⭐ {pkg.rating}</span>
            <span className="text-gray-500 text-sm">({pkg.reviews} reviews)</span>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-3">About This Tour</h2>
            <p className="text-gray-600 leading-relaxed">{pkg.description}</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Tour Highlights</h2>
            <ul className="space-y-2">
              {pkg.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-gray-600 text-sm">
                  <span className="text-green-500 mt-0.5">✓</span>{h}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Day-by-Day Itinerary</h2>
            <div className="space-y-4">
              {pkg.itinerary.map((day) => (
                <div key={day.day} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {day.day}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{day.title}</h3>
                    <p className="text-gray-500 text-sm mt-0.5">{day.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-3">What's Included</h2>
            <ul className="space-y-2">
              {pkg.includes.map((inc, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                  <span className="text-blue-500">●</span>{inc}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Booking Card */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
            <p className="text-3xl font-bold text-blue-600">{pkg.price}</p>
            <p className="text-gray-400 text-sm mt-1">per person</p>

            <div className="mt-4 space-y-3 text-sm text-gray-600">
              <div className="flex justify-between border-b pb-2">
                <span>Duration</span>
                <span className="font-medium text-gray-800">{pkg.duration}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Category</span>
                <span className="font-medium text-gray-800">{pkg.category}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span>Rating</span>
                <span className="font-medium text-gray-800">⭐ {pkg.rating} ({pkg.reviews})</span>
              </div>
              <div className="flex justify-between">
                <span>Location</span>
                <span className="font-medium text-gray-800 text-right">{pkg.location}</span>
              </div>
            </div>

            {/* Book Button — shows different text based on login status */}
            <button
              onClick={handleBookNowClick}
              className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition text-sm"
            >
              {user ? "Book This Package" : "Login to Book"}
            </button>

            {/* Show login hint if not logged in */}
            {!user && (
              <p className="text-center text-xs text-amber-600 mt-2 bg-amber-50 rounded-lg px-3 py-2">
                🔒 Please login to book this package
              </p>
            )}

            <button
              onClick={() => { setShowEnquireModal(true); setEnquireSubmitted(false); }}
              className="w-full mt-2 border border-blue-600 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition text-sm"
            >
              Enquire Now
            </button>

            <p className="text-center text-xs text-gray-400 mt-4">🔒 Secure booking • No hidden charges</p>
          </div>
        </div>
      </div>

      <footer className="bg-black text-white py-8 text-center mt-8">
        <p>© 2026 TripNexa • Smart Travel Planning Platform</p>
      </footer>

      {/* BOOK MODAL */}
      {showBookModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
            <button onClick={() => setShowBookModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl font-bold">✕</button>

            {bookSubmitted ? (
              <div className="text-center py-8">
                <p className="text-5xl mb-4">🎉</p>
                <h2 className="text-xl font-bold text-gray-900">Booking Confirmed!</h2>
                <p className="text-gray-500 mt-2 text-sm">
                  Thank you <span className="font-semibold text-blue-600">{user?.username}</span>!<br />
                  Your booking for <span className="font-semibold">{pkg.title}</span> is confirmed.<br />
                  Travel Date: <span className="font-semibold">{bookForm.date}</span><br />
                  Travelers: <span className="font-semibold">{bookForm.travelers}</span><br />
                  Total: <span className="font-semibold text-blue-600">₹{((pkg.priceNum) * Number(bookForm.travelers)).toLocaleString()}</span>
                </p>
                <button
                  onClick={() => { setShowBookModal(false); router.push("/dashboard"); }}
                  className="mt-6 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
                >
                  View My Bookings
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-bold text-gray-900 mb-1">Book This Package</h2>
                <p className="text-sm text-gray-500 mb-4">{pkg.title} — {pkg.price} per person</p>

                {bookError && (
                  <div className="mb-3 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-xs">
                    {bookError}
                  </div>
                )}

                <form onSubmit={handleBookSubmit} className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">Booking For</label>
                    <input
                      value={user?.username || ""}
                      disabled
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 text-gray-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">Phone Number *</label>
                    <input
                      required type="tel"
                      value={bookForm.phone}
                      onChange={e => setBookForm({...bookForm, phone: e.target.value})}
                      placeholder="Enter your phone number"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="text-xs font-medium text-gray-600 block mb-1">Travel Date *</label>
                      <input
                        required type="date"
                        min={new Date().toISOString().split("T")[0]}
                        value={bookForm.date}
                        onChange={e => setBookForm({...bookForm, date: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
                      />
                    </div>
                    <div className="w-28">
                      <label className="text-xs font-medium text-gray-600 block mb-1">Travelers</label>
                      <select
                        value={bookForm.travelers}
                        onChange={e => setBookForm({...bookForm, travelers: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
                      >
                        {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n}>{n}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Price summary */}
                  <div className="bg-blue-50 rounded-lg p-3 text-sm">
                    <div className="flex justify-between text-gray-600">
                      <span>{pkg.price} × {bookForm.travelers} traveler(s)</span>
                      <span className="font-bold text-blue-600">₹{((pkg.priceNum) * Number(bookForm.travelers)).toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={bookLoading}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition text-sm disabled:opacity-60"
                  >
                    {bookLoading ? "Confirming..." : "Confirm Booking"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* ENQUIRE MODAL */}
      {showEnquireModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
            <button onClick={() => setShowEnquireModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-xl font-bold">✕</button>

            {enquireSubmitted ? (
              <div className="text-center py-8">
                <p className="text-5xl mb-4">✅</p>
                <h2 className="text-xl font-bold text-gray-900">Enquiry Sent!</h2>
                <p className="text-gray-500 mt-2 text-sm">We'll get back to you within 24 hours.</p>
                <button onClick={() => setShowEnquireModal(false)} className="mt-6 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition">Done</button>
              </div>
            ) : (
              <>
                <h2 className="text-lg font-bold text-gray-900 mb-1">Enquire About This Tour</h2>
                <p className="text-sm text-gray-500 mb-4">{pkg.title} — our team will reply within 24 hours</p>
                <form onSubmit={handleEnquireSubmit} className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">Full Name *</label>
                    <input required value={enquireForm.name} onChange={e => setEnquireForm({...enquireForm, name: e.target.value})} placeholder="Enter your full name" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">Email Address *</label>
                    <input required type="email" value={enquireForm.email} onChange={e => setEnquireForm({...enquireForm, email: e.target.value})} placeholder="Enter your email" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">Phone Number</label>
                    <input type="tel" value={enquireForm.phone} onChange={e => setEnquireForm({...enquireForm, phone: e.target.value})} placeholder="Enter your phone number" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-600 block mb-1">Your Message *</label>
                    <textarea required rows={3} value={enquireForm.message} onChange={e => setEnquireForm({...enquireForm, message: e.target.value})} placeholder="Any specific questions or requirements?" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500 resize-none" />
                  </div>
                  <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition text-sm">Send Enquiry</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}