"use client";

import Link from "next/link";
import { useState } from "react";
import { storeUser } from "@/lib/actions";

export default function Register() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  // INI YANG DIUBAH → pake prevState, formData biar server action jalan stabil
  async function handleRegister(formData) {
    setLoading(true);
    setError("");

    const result = await storeUser(null, formData); // ← pake null sebagai prevState

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
    // Kalau sukses → storeUser udah redirect otomatis ke /login
    // Jadi kita ga perlu apa-apa lagi
  }

  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/img/bg.png"
          alt="background"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 border-4 border-gray-300 flex items-center justify-center">
            <svg
              className="w-16 h-16 text-gray-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-purple-900">REGISTER</h1>
        </div>

        {/* INI TETAP SAMA, CUMA TAMBAH LOADING & ERROR CANTIK */}
        <form action={handleRegister} className="space-y-6">
          {error && (
            <p className="text-red-600 text-center font-medium -mt-4 bg-red-50 py-3 rounded-lg border border-red-200">
              {error}
            </p>
          )}

          <div>
            <label className="block text-sm text-gray-600 mb-2">Email</label>
            <input
              type="email"
              name="email"
              required
              placeholder="Masukkan email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-black placeholder:text-gray-400/80 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-2">Username</label>
            <input
              type="text"
              name="username"
              required
              placeholder="Masukkan username"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-black placeholder:text-gray-400/80 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-2">Password</label>
            <input
              type="password"
              name="password"
              required
              placeholder="Masukkan password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-black placeholder:text-gray-400/80 focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600 mb-2">
              Upload Foto (opsional)
            </label>
            <input
              type="file"
              name="image"
              accept="image/*"
              className="w-full px-4 py-3 border border-gray-300 text-black/50  rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pink-50 file:text-pink-700 hover:file:bg-pink-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-600 text-white font-bold py-4 rounded-lg hover:bg-pink-700 transition mt-8 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Daftar bentar ya..." : "DAFTAR"}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          sudah punya akun?{" "}
          <Link
            href="/login"
            className="text-pink-600 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
