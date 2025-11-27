"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [role, setRole] = useState("Anggota");
  const [loading, setLoading] = useState(false);

  async function handleLogin(formData) {
    setLoading(true);
    const email = formData.get("email");
    const password = formData.get("password");

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
      role, // kirim role ke backend
    });

    if (!res?.ok || res?.error) {
      setLoading(false);
      alert("Email atau password salah");
      return;
    }


    alert("Welcome back!");

    // Redirect sesuai role
    if (role === "Petugas") {
      router.push("/buku"); // dashboard petugas
    } else {
      router.push("/buku-anggota"); // home user
    }
    router.refresh();
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center relative overflow-hidden">
      {/* Background gambar perpustakaan */}
      <div className="absolute inset-0 ">
        <img
          src="/img/bg.png"
          alt="background"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Card Login */}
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
          <h1 className="text-3xl font-bold text-purple-900">LOGIN</h1>
        </div>

        <form action={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-600 mb-2">Username</label>
            <input
              type="text"
              name="email"
              placeholder="Masukkan username"
              required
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
              Masuk Sebagai
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 focus:outline-none focus:border-purple-500"
            >
              <option value="Anggota"> Anggota </option>
              <option value="Petugas"> Petugas</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-pink-600 text-white font-bold py-4 rounded-lg hover:bg-pink-700 transition mt-8 disabled:opacity-70"
          >
            {loading ? "Tunggu bentar.." : "MASUK"}
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          belum punya akun?{" "}
          <Link
            href="/register"
            className="text-pink-600 font-semibold hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
