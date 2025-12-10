"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          email,
          password,
          role: "user",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.message || "Gagal mendaftar");
        setLoading(false);
        return;
      }

      router.push("/login");
    } catch (error) {
      console.log(error);
      setErrorMsg("Terjadi kesalahan server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-100 px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-blue-900 mb-6 text-center">
          Register
        </h1>

          {errorMsg && (
            <p className="text-red-600 text-center font-medium">{errorMsg}</p>
          )}

          <form className="space-y-5" onSubmit={handleRegister}>

            <div>
              <label className="block text-blue-900 font-semibold mb-2">
                Username
              </label>
              <input
                type="text"
                placeholder="Masukkan Username"
                className="w-full px-4 py-2 border border-blue-900 rounded-lg focus:ring-2 focus:ring-blue-900 text-black"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-blue-900 font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                placeholder="Masukkan Email"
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
                placeholder="Masukkan Kata Sandi"
                className="w-full px-4 py-2 border border-blue-900 rounded-lg focus:ring-2 focus:ring-blue-900 text-black"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-900 hover:bg-blue-800"
          >
            {loading ? "Loading..." : "Register"}
          </Button>

            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account?{" "}
              <a href="/login" className="text-blue-900 hover:underline font-semibold">
                Login
              </a>
            </p>
          </form>
        </div>
        </div>
  );
}