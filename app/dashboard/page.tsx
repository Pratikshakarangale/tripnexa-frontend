"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) { router.push("/login"); return; }
    setUser(JSON.parse(stored));
    const h = new Date().getHours();
    setGreeting(h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening");
  }, []);

  const logout = () => {
    localStorage.clear();
    router.push("/login");
  };

  if (!user) return null;

  const stats = [
    { label: "Trips Taken", value: "0", icon: "✈️", color: "from-blue-500 to-blue-600" },
    { label: "Upcoming", value: "0", icon: "📅", color: "from-violet-500 to-violet-600" },
    { label: "Saved Places", value: "0", icon: "❤️", color: "from-rose-500 to-rose-600" },
    { label: "Reviews Given", value: "0", icon: "⭐", color: "from-amber-500 to-amber-600" },
  ];

  const quickLinks = [
    { label: "Explore Packages", icon: "🧳", desc: "Browse 500+ curated tours", href: "/explore-packages", bg: "bg-blue-50 hover:bg-blue-100 border-blue-100" },
    { label: "Destinations", icon: "🗺️", desc: "Discover top destinations", href: "/destinations", bg: "bg-violet-50 hover:bg-violet-100 border-violet-100" },
    { label: "Featured Tours", icon: "🏆", desc: "Hand-picked best packages", href: "/featured", bg: "bg-amber-50 hover:bg-amber-100 border-amber-100" },
  ];

  const destinations = [
    { name: "Kashmir", tag: "Nature", img: "https://images.unsplash.com/photo-1593181629936-11c609b8db9b?w=400&auto=format&fit=crop" },
    { name: "Bali", tag: "International", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&auto=format&fit=crop" },
    { name: "Kedarnath", tag: "Spiritual", img: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&auto=format&fit=crop" },
    { name: "Dubai", tag: "Luxury", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&auto=format&fit=crop" },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7ff]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />

      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 shadow-sm z-40 flex flex-col">
        {/* Logo */}
        <div className="px-6 py-5 border-b border-gray-100">
          <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <img src="/logo.png" alt="TripNexa" className="h-8 w-8 object-contain" /> TripNexa
          </h1>
        </div>

        {/* User Card */}
        <div className="mx-4 mt-5 p-4 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white">
          <div className="w-12 h-12 rounded-full bg-white/30 flex items-center justify-center text-xl font-bold mb-2">
            {user.username?.[0]?.toUpperCase()}
          </div>
          <p className="font-semibold text-sm">{user.username}</p>
          <p className="text-blue-100 text-xs mt-0.5">{user.email}</p>
          <span className="mt-2 inline-block bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">
            {user.role}
          </span>
        </div>

        {/* Nav */}
        <nav className="mt-6 px-4 flex-1">
          {[
            { icon: "🏠", label: "Dashboard", active: true },
            { icon: "🧳", label: "My Bookings", active: false },
            { icon: "❤️", label: "Saved Trips", active: false },
            { icon: "⭐", label: "My Reviews", active: false },
            { icon: "👤", label: "Profile", active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium mb-1 transition-all ${
                item.active
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-4 pb-6">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all"
          >
            <span>🚪</span> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">

        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-gray-400 text-sm font-medium">{greeting} 👋</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1" style={{ fontFamily: "'Playfair Display', serif" }}>
              Welcome back, {user.username}!
            </h2>
            <p className="text-gray-400 text-sm mt-1">Ready to plan your next adventure?</p>
          </div>
          <button
            onClick={() => router.push("/explore-packages")}
            className="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
          >
            <span>✈️</span> Book a Trip
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl shadow-md`}>
                {s.icon}
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{s.value}</p>
                <p className="text-gray-400 text-xs mt-0.5">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-3 gap-6">

          {/* Quick Links */}
          <div className="col-span-1 space-y-4">
            <h3 className="text-base font-bold text-gray-800">Quick Actions</h3>
            {quickLinks.map((q) => (
              <button
                key={q.label}
                onClick={() => router.push(q.href)}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all text-left ${q.bg}`}
              >
                <span className="text-2xl">{q.icon}</span>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{q.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{q.desc}</p>
                </div>
                <span className="ml-auto text-gray-300">→</span>
              </button>
            ))}

            {/* Profile Card */}
            <div className="bg-gradient-to-br from-blue-600 to-violet-600 rounded-2xl p-5 text-white mt-2">
              <p className="text-xs text-blue-100 font-medium uppercase tracking-wider">Your Profile</p>
              <p className="text-lg font-bold mt-1">{user.username}</p>
              <p className="text-blue-100 text-xs mt-1">{user.email || "No email set"}</p>
              <div className="mt-4 pt-4 border-t border-white/20 flex justify-between text-xs text-blue-100">
                <span>Role: <strong className="text-white">{user.role}</strong></span>
                <span>Member since 2026</span>
              </div>
            </div>
          </div>

          {/* Trending Destinations */}
          <div className="col-span-2">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-bold text-gray-800">Trending Destinations</h3>
              <button
                onClick={() => router.push("/destinations")}
                className="text-blue-600 text-sm font-medium hover:underline"
              >
                View all →
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {destinations.map((d) => (
                <div
                  key={d.name}
                  onClick={() => router.push("/explore-packages")}
                  className="relative rounded-2xl overflow-hidden h-44 cursor-pointer group shadow-sm"
                >
                  <img
                    src={d.img}
                    alt={d.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="text-xs bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/30">
                      {d.tag}
                    </span>
                    <p className="text-lg font-bold mt-1">{d.name}</p>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-white text-blue-600 text-xs font-semibold px-3 py-1 rounded-full shadow">
                      Explore →
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Banner */}
            <div className="mt-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 p-6 text-white flex justify-between items-center">
              <div>
                <p className="font-bold text-lg">Plan your dream trip today</p>
                <p className="text-blue-100 text-sm mt-1">500+ verified packages from trusted agencies</p>
              </div>
              <button
                onClick={() => router.push("/explore-packages")}
                className="bg-white text-blue-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-50 transition text-sm whitespace-nowrap"
              >
                Browse Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
