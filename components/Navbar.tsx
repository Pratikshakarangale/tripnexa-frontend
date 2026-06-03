"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const logout = () => {
    localStorage.clear();
    setUser(null);
    router.push("/login");
  };

  const getDashboardLink = () => {
    if (!user) return "/login";
    if (user.role === "ADMIN") return "/admin/dashboard";
    if (user.role === "AGENCY") return "/agency/dashboard";
    return "/dashboard";
  };

  return (
    <nav className="flex justify-between items-center px-10 py-4 bg-white shadow text-black sticky top-0 z-50">
      
      <h1
        className="flex items-center gap-2 text-2xl font-bold text-blue-600 cursor-pointer"
        onClick={() => router.push("/")}
      >
        <img src="/logo.png" alt="TripNexa" className="h-8 w-8 object-contain" />
        TripNexa
      </h1>

      <div className="flex gap-8 font-medium text-black">
        <a href="/" className={pathname === "/" ? "text-blue-600 font-bold border-b-2 border-blue-600" : "hover:text-blue-600 transition"}>Home</a>
        <a href="/explore-packages" className={pathname === "/explore-packages" ? "text-blue-600 font-bold border-b-2 border-blue-600" : "hover:text-blue-600 transition"}>Explore Packages</a>
        <a href="/destinations" className={pathname === "/destinations" ? "text-blue-600 font-bold border-b-2 border-blue-600" : "hover:text-blue-600 transition"}>Destinations</a>
        <a href="/featured" className={pathname === "/featured" ? "text-blue-600 font-bold border-b-2 border-blue-600" : "hover:text-blue-600 transition"}>Featured</a>
      </div>

      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <div
              className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 px-3 py-1.5 rounded-lg transition"
              onClick={() => router.push(getDashboardLink())}
            >
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
                {user.username?.[0]?.toUpperCase()}
              </div>
              <div className="text-sm">
                <p className="font-semibold text-gray-800 leading-tight">{user.username}</p>
                <p className="text-xs text-gray-400 leading-tight">{user.role}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="bg-red-50 text-red-500 border border-red-200 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-100 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <a href="/login" className="text-black hover:text-blue-600 font-medium">Sign In</a>
            <a href="/signup" className="bg-blue-600 px-4 py-2 rounded-lg text-white hover:bg-blue-700 transition">Get Started</a>
          </>
        )}
      </div>

    </nav>
  );
}