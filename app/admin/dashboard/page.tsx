"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [pendingAgencies, setPendingAgencies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) { router.push("/login"); return; }
    const u = JSON.parse(stored);
    if (u.role !== "ADMIN") { router.push("/dashboard"); return; }
    setUser(u);
    fetchPendingAgencies();
  }, []);

  const fetchPendingAgencies = async () => {
    const token = localStorage.getItem("access_token");
    const res = await fetch("http://127.0.0.1:8000/api/auth/admin/pending-agencies/", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setPendingAgencies(Array.isArray(data) ? data : []);
  };

  const approveAgency = async (id: number, username: string) => {
    setLoading(true);
    const token = localStorage.getItem("access_token");
    const res = await fetch(`http://127.0.0.1:8000/api/auth/admin/approve-agency/${id}/`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setMessage(data.message || "Approved!");
    fetchPendingAgencies();
    setLoading(false);
    setTimeout(() => setMessage(""), 3000);
  };

  const rejectAgency = async (id: number) => {
    setLoading(true);
    const token = localStorage.getItem("access_token");
    const res = await fetch(`http://127.0.0.1:8000/api/auth/admin/reject-agency/${id}/`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setMessage(data.message || "Rejected!");
    fetchPendingAgencies();
    setLoading(false);
    setTimeout(() => setMessage(""), 3000);
  };

  const logout = () => { localStorage.clear(); router.push("/login"); };

  if (!user) return null;

  const stats = [
    { label: "Total Users", value: "—", icon: "👥", color: "from-blue-500 to-blue-600" },
    { label: "Pending Agencies", value: pendingAgencies.length.toString(), icon: "⏳", color: "from-amber-500 to-amber-600" },
    { label: "Packages", value: "—", icon: "📦", color: "from-green-500 to-green-600" },
    { label: "Bookings", value: "—", icon: "📋", color: "from-violet-500 to-violet-600" },
  ];

  const menuItems = [
    { id: "dashboard", icon: "🏠", label: "Dashboard" },
    { id: "agencies", icon: "⏳", label: "Pending Agencies" },
    { id: "users", icon: "👥", label: "Users" },
    { id: "packages", icon: "📦", label: "Packages" },
    { id: "bookings", icon: "📋", label: "Bookings" },
    { id: "analytics", icon: "📊", label: "Analytics" },
  ];

  return (
    <div className="min-h-screen bg-gray-950" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap" rel="stylesheet" />

      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-gray-900 border-r border-gray-800 z-40 flex flex-col">
        <div className="px-6 py-5 border-b border-gray-800">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <img src="/logo.png" alt="TripNexa" className="h-8 w-8 object-contain" /> TripNexa
          </h1>
          <span className="text-xs text-red-400 font-medium bg-red-950 px-2 py-0.5 rounded-full mt-1 inline-block border border-red-900">Admin Panel</span>
        </div>

        <div className="mx-4 mt-5 p-4 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-800 border border-gray-700">
          <div className="w-12 h-12 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-xl font-bold mb-2 text-white">
            {user.username?.[0]?.toUpperCase()}
          </div>
          <p className="font-semibold text-sm text-white">{user.username}</p>
          <p className="text-gray-400 text-xs mt-0.5">{user.email}</p>
          <span className="mt-2 inline-block bg-red-500/20 text-red-400 text-xs px-2 py-0.5 rounded-full border border-red-500/30">ADMIN</span>
        </div>

        <nav className="mt-6 px-4 flex-1">
          {menuItems.map((item) => (
            <button key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium mb-1 transition-all ${
                activeTab === item.id ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
              {item.id === "agencies" && pendingAgencies.length > 0 && (
                <span className="ml-auto bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {pendingAgencies.length}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="px-4 pb-6">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-950 transition-all">
            <span>🚪</span> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">

        {/* Success/Error Message */}
        {message && (
          <div className="mb-6 p-4 rounded-xl bg-green-900/50 border border-green-700 text-green-300 text-sm font-medium">
            ✅ {message}
          </div>
        )}

        {/* Dashboard Tab */}
        {activeTab === "dashboard" && (
          <>
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-gray-400 text-sm">Admin Control Center</p>
                <h2 className="text-3xl font-bold text-white mt-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Welcome, {user.username}
                </h2>
                <p className="text-gray-500 text-sm mt-1">Full platform control and oversight</p>
              </div>
              <div className="flex items-center gap-2 bg-gray-900 border border-gray-800 px-4 py-2 rounded-xl">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-gray-300 text-sm font-medium">System Online</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-8">
              {stats.map((s) => (
                <div key={s.label} className="bg-gray-900 rounded-2xl p-5 border border-gray-800 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl`}>
                    {s.icon}
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{s.value}</p>
                    <p className="text-gray-500 text-xs mt-0.5">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pending Alert */}
            {pendingAgencies.length > 0 && (
              <div className="bg-amber-950/50 border border-amber-800/50 rounded-2xl p-6 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-2xl">⏳</div>
                  <div>
                    <p className="font-bold text-amber-300">{pendingAgencies.length} Agency Approval{pendingAgencies.length > 1 ? "s" : ""} Pending</p>
                    <p className="text-amber-500 text-sm mt-0.5">Review and approve agency registration requests</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab("agencies")}
                  className="bg-amber-500 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-amber-600 transition text-sm"
                >
                  Review Now →
                </button>
              </div>
            )}
          </>
        )}

        {/* Pending Agencies Tab */}
        {activeTab === "agencies" && (
          <>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
                Pending Agency Approvals
              </h2>
              <p className="text-gray-500 text-sm mt-1">Review and approve or reject agency registrations</p>
            </div>

            {pendingAgencies.length === 0 ? (
              <div className="bg-gray-900 rounded-2xl border border-gray-800 p-16 text-center">
                <p className="text-4xl mb-4">✅</p>
                <p className="text-gray-300 font-semibold text-lg">No Pending Agencies</p>
                <p className="text-gray-500 text-sm mt-2">All agency requests have been reviewed</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingAgencies.map((agency) => (
                  <div key={agency.id} className="bg-gray-900 rounded-2xl border border-gray-800 p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-xl font-bold text-amber-400">
                        {agency.username?.[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p className="text-white font-semibold">{agency.username}</p>
                        <p className="text-gray-400 text-sm">{agency.email}</p>
                        <p className="text-gray-600 text-xs mt-1">
                          Registered: {new Date(agency.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => approveAgency(agency.id, agency.username)}
                        disabled={loading}
                        className="bg-green-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition disabled:opacity-50"
                      >
                        ✅ Approve
                      </button>
                      <button
                        onClick={() => rejectAgency(agency.id)}
                        disabled={loading}
                        className="bg-red-600/20 text-red-400 border border-red-600/30 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-red-600/30 transition disabled:opacity-50"
                      >
                        ❌ Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Other tabs placeholder */}
        {!["dashboard", "agencies"].includes(activeTab) && (
          <div className="bg-gray-900 rounded-2xl border border-gray-800 p-16 text-center">
            <p className="text-4xl mb-4">🚧</p>
            <p className="text-gray-300 font-semibold text-lg">Coming Soon</p>
            <p className="text-gray-500 text-sm mt-2">This section is under development</p>
          </div>
        )}
      </div>
    </div>
  );
}