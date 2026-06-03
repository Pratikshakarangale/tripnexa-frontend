"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authAPI } from "../../lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleLogin = async () => {
    if (!form.username || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      const data = await authAPI.login(form.username, form.password);
      // Redirect based on role
      if (data.user.role === "ADMIN") window.location.href = "/admin/dashboard";
      else window.location.href = "/";
    } catch (err: any) {
      const msg =
        err?.non_field_errors?.[0] ||
        err?.username?.[0] ||
        err?.password?.[0] ||
        err?.detail ||
        "Invalid username or password.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative w-[380px] p-8 rounded-2xl backdrop-blur-lg bg-white/20 border border-white/30 shadow-2xl">
        <h1 className="text-3xl font-bold text-center text-white mb-2">TripNexa</h1>
        <p className="text-center text-gray-200 mb-6">Login to your account</p>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/30 border border-red-400 text-white text-sm text-center">
            {error}
          </div>
        )}

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-white/30 text-white placeholder-gray-200 outline-none focus:ring-2 focus:ring-white"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded-lg bg-white/30 text-white placeholder-gray-200 outline-none focus:ring-2 focus:ring-white"
        />

        <div className="flex justify-between text-sm text-white mb-5">
          <label className="flex items-center gap-2">
            <input type="checkbox" /> Remember me
          </label>
          <a href="#" className="hover:underline">Forgot password?</a>
        </div>

        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center mt-6 text-white">
          Don't have an account?{" "}
          <a href="/signup" className="font-semibold underline">Sign up</a>
        </p>
      </div>
    </div>
  );
}