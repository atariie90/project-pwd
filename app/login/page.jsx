"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // ✅ Penting untuk cookie
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || "Login gagal");
        setLoading(false);
        return;
      }

      // ✅ Simpan user ke localStorage
      localStorage.setItem("user", JSON.stringify(data.user));

      // ✅ Trigger event agar layout update
      window.dispatchEvent(new Event("user-updated"));

      // ✅ Gunakan window.location.href untuk full page reload
      // Ini memastikan cookie sudah ter-set sebelum middleware dijalankan
      if (data.user.role === "admin") {
        window.location.href = "/dashboard";
      } else {
        window.location.href = "/user/homepage";
      }

    } catch (error) {
      console.error("Login error:", error);
      setErrorMsg("Terjadi kesalahan server");
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-100 px-4">
        <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">

          <h1 className="text-3xl font-bold text-blue-900 mb-6 text-center">
            Login
          </h1>

          {errorMsg && (
            <p className="text-red-600 font-medium text-center mb-2">
              {errorMsg}
            </p>
          )}

          <form className="space-y-5" onSubmit={handleLogin}>
            <div className="flex flex-col">
              <label className="block text-blue-900 font-semibold mb-2">Email</label>
              <input
                type="email"
                placeholder="Masukkan Email..."
                className="w-full px-4 py-2 border border-blue-900 rounded-lg focus:ring-2 focus:ring-blue-900 text-black"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-blue-900 font-semibold mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Masukkan Password..."
                className="w-full px-4 py-2 border border-blue-900 rounded-lg focus:ring-2 focus:ring-blue-900 text-black"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-900 hover:bg-teal-700"
            >
              {loading ? "Loading..." : "Login"}
            </Button>

            <p className="text-center text-sm text-gray-600 mt-4">
              Don't have an account?{" "}
              <a href="/register" className="text-blue-900 hover:underline font-semibold">
                Register
              </a>
            </p>
          </form>
        </div>
        </div>
  );
}