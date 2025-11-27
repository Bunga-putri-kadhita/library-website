"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import dynamic from "next/dynamic";

const ProfilePopup = dynamic(() => import("@/app/components/ProfilePopup"), {
  ssr: false,
  loading: () => (
    <div className="w-12 h-12 rounded-full bg-pink-200 animate-pulse ring-4 ring-pink-300" />
  ),
});

export default function BookingPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const bookings = [
    {
      no: 1,
      judul: "Eccedentesiast",
      penulis: "Ita km",
      tglPinjam: "10/10/2022",
      tglKembali: "10/29/2022",
      status: "Terlambat",
      denda: "5.000",
      action: "edit",
    },
    {
      no: 2,
      judul: "Laut Bercerita",
      penulis: "Leila S. Chudori",
      tglPinjam: "10/15/2022",
      tglKembali: "08/16/2022",
      status: "Sudah Kembali",
      denda: "-",
      action: "edit",
    },
    {
      no: 3,
      judul: "Perpustakaan Tengah Malam (The Midnight Library)",
      penulis: "Matt Haig",
      tglPinjam: "07/07/2022",
      tglKembali: "-",
      status: "Belum Kembali",
      denda: "-",
      action: "edit",
    },
    {
      no: 3,
      judul: "Perpustakaan Tengah Malam (The Midnight Library)",
      penulis: "Matt Haig",
      tglPinjam: "-",
      tglKembali: "-",
      status: "Belum Diambil",
      denda: "-",
      action: "check",
    },
    {
      no: 2,
      judul: "Laut Bercerita",
      penulis: "Leila S. Chudori",
      tglPinjam: "-",
      tglKembali: "-",
      status: "Belum Dikonfirmasi",
      denda: "-",
      action: "close",
    },
    {
      no: 2,
      judul: "Laut Bercerita",
      penulis: "Leila S. Chudori",
      tglPinjam: "-",
      tglKembali: "-",
      status: "Ditolak",
      denda: "-",
      action: "close",
    },
  ];

  const getStatusColor = (status) => {
    const colors = {
      Terlambat: "bg-red-100 text-red-700",
      "Sudah Kembali": "bg-green-100 text-green-700",
      "Belum Kembali": "bg-yellow-100 text-yellow-700",
      "Belum Diambil": "bg-pink-100 text-pink-700",
      "Belum Dikonfirmasi": "bg-blue-100 text-blue-700",
      Ditolak: "bg-red-100 text-red-700",
    };
    return colors[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/buku-anggota" className="flex items-center gap-3">
              <Image
                src="/img/logo.png"
                alt="Everest Library"
                width={40}
                height={40}
              />
              <span className="font-bold text-xl text-[#EE6983]">EVEREST</span>
              <span className="font-bold text-xl text-black">LIBRARY</span>
            </Link>
     <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
                  🔍
                </span>
                <input
                  type="text"
                  placeholder="cari buku"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-5 py-3 text-black border border-gray-300 rounded-full focus:outline-none focus:border-pink-500 focus:ring-4 focus:ring-pink-100 transition"
                />
              </div>
            </div>

            <nav className="flex items-center gap-8">
              <Link
                href="/buku-anggota"
                className="text-lg font-medium text-gray-700 hover:text-[#850E35]"
              >
                Buku
              </Link>
              <Link
                href="/buku-anggota/booking"
                className="text-lg font-bold text-[#EE6983]"
              >
                Booking
              </Link>
              <ProfilePopup />
            </nav>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800">Daftar Booking</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  {[
                    "No",
                    "Judul",
                    "Penulis",
                    "Tanggal Pinjam",
                    "Tanggal Kembali",
                    "Status",
                    "Denda",
                    "Action",
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-4 text-left text-sm font-semibold text-gray-700"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings.map((item, i) => (
                  <tr
                    key={i}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="px-6 py-5 text-gray-800">{item.no}</td>
                    <td className="px-6 py-5 font-medium text-gray-800">
                      {item.judul}
                    </td>
                    <td className="px-6 py-5 text-gray-600">{item.penulis}</td>
                    <td className="px-6 py-5 text-gray-600">
                      {item.tglPinjam}
                    </td>
                    <td className="px-6 py-5 text-gray-600">
                      {item.tglKembali}
                    </td>
                    <td className="px-6 py-5">
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(
                          item.status
                        )}`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-gray-800">{item.denda}</td>
                    <td className="px-6 py-5 text-lg">
                      {item.action === "edit" && "Edit"}
                      {item.action === "check" && "Check"}
                      {item.action === "close" && "Close"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
