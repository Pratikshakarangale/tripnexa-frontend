"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AgencyDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) { router.push("/login"); return; }
    const u = JSON.parse(stored);
    if (u.role !== "AGENCY") { router.push("/dashboard"); return; }
    setUser(u);
  }, []);

  const logout = () => { localStorage.clear(); router.push("/login"); };

  if (!user) return null;

  const stats = [
    { label: "Total Packages", value: "0", icon: "📦", color: "from-blue-500 to-blue-600" },
    { label: "Active Bookings", value: "0", icon: "📋", color: "from-green-500 to-green-600" },
    { label: "Total Revenue", value: "₹0", icon: "💰", color: "from-amber-500 to-amber-600" },
    { label: "Reviews", value: "0", icon: "⭐", color: "from-violet-500 to-violet-600" },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7ff]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />

      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 shadow-sm z-40 flex flex-col">
        <div className="px-6 py-5 border-b border-gray-100">
          <h1 className="text-2xl font-bold text-blue-600 flex items-center gap-2">
            <img src="/logo.png" alt="TripNexa" className="h-8 w-8 object-contain" /> TripNexa
          </h1>
          <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full mt-1 inline-block">Agency Panel</span>
        </div>

        <div className="mx-4 mt-5 p-4 rounded-2xl bg-gradient-to-br from-green-500 to-teal-600 text-white">
          <div className="w-12 h-12 rounded-full bg-white/30 flex items-center justify-center text-xl font-bold mb-2">
            {user.username?.[0]?.toUpperCase()}
          </div>
          <p className="font-semibold text-sm">{user.username}</p>
          <p className="text-green-100 text-xs mt-0.5">{user.email}</p>
          <span className="mt-2 inline-block bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">AGENCY</span>
        </div>

        <nav className="mt-6 px-4 flex-1">
          {[
            { icon: "🏠", label: "Dashboard", active: true },
            { icon: "📦", label: "My Packages", active: false },
            { icon: "📋", label: "Bookings", active: false },
            { icon: "💰", label: "Revenue", active: false },
            { icon: "⭐", label: "Reviews", active: false },
            { icon: "👤", label: "Agency Profile", active: false },
          ].map((item) => (
            <button key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium mb-1 transition-all ${
                item.active ? "bg-green-50 text-green-600" : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`}
            >
              <span>{item.icon}</span>{item.label}
            </button>
          ))}
        </nav>

        <div className="px-4 pb-6">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition-all">
            <span>🚪</span> Logout
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="ml-64 p-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-gray-400 text-sm font-medium">Agency Dashboard</p>
            <h2 className="text-3xl font-bold text-gray-900 mt-1" style={{ fontFamily: "'Playfair Display', serif" }}>
              Welcome, {user.username}!
            </h2>
            <p className="text-gray-400 text-sm mt-1">Manage your packages and bookings</p>
          </div>
          <button className="bg-green-600 text-white px-5 py-3 rounded-xl font-semibold text-sm hover:bg-green-700 transition shadow-lg shadow-green-200 flex items-center gap-2">
            <span>➕</span> Add New Package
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

        <div className="grid grid-cols-2 gap-6">
          {/* Recent Bookings */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-base font-bold text-gray-800 mb-4">Recent Bookings</h3>
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <p className="text-4xl mb-3">📋</p>
              <p className="text-gray-500 text-sm">No bookings yet</p>
              <p className="text-gray-400 text-xs mt-1">Bookings will appear here once travelers book your packages</p>
            </div>
          </div>

          {/* My Packages */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-base font-bold text-gray-800">My Packages</h3>
              <button className="text-green-600 text-xs font-medium bg-green-50 px-3 py-1 rounded-full hover:bg-green-100 transition">
                + Add Package
              </button>
            </div>
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <p className="text-4xl mb-3">📦</p>
              <p className="text-gray-500 text-sm">No packages added yet</p>
              <p className="text-gray-400 text-xs mt-1">Add your first tour package to start receiving bookings</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-green-500 to-teal-600 p-6 text-white flex justify-between items-center">
          <div>
            <p className="font-bold text-lg">Start adding your tour packages</p>
            <p className="text-green-100 text-sm mt-1">Reach 50,000+ travelers on TripNexa</p>
          </div>
          <button className="bg-white text-green-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-green-50 transition text-sm">
            Add First Package →
          </button>
        </div>
      </div>
    </div>
  );
}