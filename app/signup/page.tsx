"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authAPI } from "../../lib/api";

export default function Signup() {
  const router = useRouter();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm_password: "",
    role: "USER",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSignup = async () => {
    if (!form.username || !form.email || !form.password || !form.confirm_password) {
      setError("Please fill in all fields.");
      return;
    }
    if (form.password !== form.confirm_password) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      const data = await authAPI.register(form);
      if (data.message) {
        setSuccess(data.message);
      } else {
        if (data.user.role === "ADMIN") window.location.href = "/admin/dashboard";
        else window.location.href = "/";
      }
    } catch (err: any) {
      const firstError = (obj: any) => {
        if (!obj) return "Registration failed.";
        const key = Object.keys(obj)[0];
        const val = obj[key];
        return Array.isArray(val) ? val[0] : String(val);
      };
      setError(firstError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="travel background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="backdrop-blur-lg bg-white/20 border border-white/30 p-10 rounded-2xl shadow-xl w-[380px]">
        <h2 className="text-3xl font-bold text-center text-black mb-6">Create Account</h2>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-100/80 border border-red-300 text-red-700 text-sm text-center">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 rounded-lg bg-green-100/80 border border-green-300 text-green-700 text-sm text-center">
            {success}
          </div>
        )}

        <div className="space-y-4">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/30 text-black placeholder-black outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/30 text-black placeholder-black outline-none"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/30 text-black placeholder-black outline-none"
          />
          <input
            type="password"
            name="confirm_password"
            placeholder="Confirm Password"
            value={form.confirm_password}
            onChange={handleChange}
            className="w-full p-3 rounded-lg bg-white/30 text-black placeholder-black outline-none"
          />

          {/* Role Toggle */}
          <div className="flex gap-2">
            {["USER", "AGENCY"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setForm({ ...form, role: r })}
                className={`flex-1 py-2 rounded-lg text-sm font-medium border transition ${
                  form.role === r
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white/30 text-black border-white/50 hover:bg-white/50"
                }`}
              >
                {r === "USER" ? "Traveler" : "Travel Agency"}
              </button>
            ))}
          </div>
          {form.role === "AGENCY" && (
            <p className="text-xs text-gray-700 bg-yellow-50/70 rounded-lg px-3 py-2">
              Agency accounts require admin approval before login.
            </p>
          )}

          <button
            onClick={handleSignup}
            disabled={loading}
            className="w-full bg-white text-blue-600 font-semibold py-3 rounded-lg hover:bg-gray-200 transition disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Sign Up"}
          </button>
        </div>

        <p className="text-center text-black mt-5">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold underline">Login</Link>
        </p>
      </div>
    </div>
  );
}