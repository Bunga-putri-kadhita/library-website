// components/ProfilePopup.tsx
"use client";

import Image from "next/image";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function ProfilePopup() {
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  // Loading skeleton
  if (status === "loading") {
    return (
      <div className="w-14 h-14 rounded-full bg-gray-300 animate-pulse ring-4 ring-pink-300" />
    );
  }

  // Kalau belum login
  if (!session?.user) return null;

  const user = session.user;

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/");
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* Tombol Avatar (yang diklik buat buka popup) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="focus:outline-none transition-all hover:scale-110"
      >
        <Image
          src={user.image || "/kirin.jpg"}
          alt="Profile"
          width={56}
          height={56}
          className="rounded-full ring-4 ring-pink-500 shadow-lg hover:ring-[#EE6983] transition-all"
        />
      </button>

      {/* Popup Card */}
      {isOpen && (
        <>
          {/* Background blur + close saat klik luar */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Card utama */}
          <div className="absolute right-0 mt-4 z-50 w-80">
            <div className="bg-gradient-to-br from-[#850E35] via-[#EE6983] to-[#EE6983] rounded-3xl shadow-2xl overflow-hidden border border-pink-600">
              {/* Header dengan foto besar */}
              <div className="relative h-32 bg-gradient-to-r from-[#850E35] via-[#EE6983] to-[#EE6983]">
                <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2">
                  <Image
                    src={user.image || "/kirin.jpg"}
                    alt={user.name || "User"}
                    width={140}
                    height={140}
                    className="rounded-full ring-8 ring-white shadow-2xl border-4 border-pink-300"
                  />
                </div>
              </div>

              {/* Konten */}
              <div className="pt-20 pb-8 px-8 text-center text-white">
                <h3 className="text-2xl font-bold">
                  {user.name || user.username || "User"}
                </h3>

                <p className="text-pink-200 text-lg font-medium mt-1">
                  @{user.username || user.email?.split("@")[0] || "user"}
                </p>

                <p className="text-pink-100 text-sm mt-2 opacity-90">
                  {user.email}
                </p>

                {/* Role Badge */}
                <div className="mt-4">
                  <span className="inline-block bg-white bg-opacity-20 text-[#850E35] text-xs font-bold px-4 py-2 rounded-full border border-pink-300">
                    {user.role || "Member"}
                  </span>
                </div>

                {/* Tombol Logout */}
                <button
                  onClick={handleLogout}
                  className="mt-8 w-full bg-white text-pink-800 font-bold py-3 rounded-full hover:bg-pink-50 transition-all transform hover:scale-105 shadow-lg"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
