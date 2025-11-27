"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function BookingPetugas() {
  const [searchQuery, setSearchQuery] = useState("");

  const bookings = [
    {
      no: 1,
      nama: "Siti Aisyah",
      email: "siti@example.com",
      judul: "Laut Bercerita",
      tglPinjam: "10/10/2025",
      tglKembali: "24/10/2025",
      status: "Dipinjam",
    },
    {
      no: 2,
      nama: "Ahmad Rizki",
      email: "ahmad@gmail.com",
      judul: "Eccedentesiast",
      tglPinjam: "15/10/2025",
      tglKembali: "20/10/2025",
      status: "Terlambat",
    },
    {
      no: 3,
      nama: "Rina Melati",
      email: "rina.m@gmail.com",
      judul: "The Midnight Library",
      tglPinjam: "-",
      tglKembali: "-",
      status: "Menunggu Konfirmasi",
    },
    {
      no: 4,
      nama: "Budi Santoso",
      email: "budi.s@yahoo.com",
      judul: "Atomic Habits",
      tglPinjam: "-",
      tglKembali: "-",
      status: "Menunggu Pengambilan",
    },
    {
      no: 5,
      nama: "Dewi Lestari",
      email: "dewi.lestari@outlook.com",
      judul: "Filosofi Teras",
      tglPinjam: "01/11/2025",
      tglKembali: "08/11/2025",
      status: "Sudah Kembali",
    },
    {
      no: 6,
      nama: "Fajar Nugroho",
      email: "fajar_n@gmail.com",
      judul: "Sapiens",
      tglPinjam: "20/11/2025",
      tglKembali: "-",
      status: "Dipinjam",
    },
  ];

  const getStatusColor = (status) => {
    const colors = {
      Dipinjam: "bg-blue-100 text-blue-700",
      Terlambat: "bg-red-100 text-red-700",
      "Menunggu Konfirmasi": "bg-purple-100 text-purple-700",
      "Menunggu Pengambilan": "bg-orange-100 text-orange-700",
      "Sudah Kembali": "bg-green-100 text-green-700",
    };
    return colors[status] || "bg-gray-100 text-gray-700";
  };

  const handleAction = (status, nama) => {
    if (status.includes("Konfirmasi"))
      alert(`Booking ${nama} telah dikonfirmasi`);
    if (status.includes("Pengambilan"))
      alert(`Buku telah diserahkan ke ${nama}`);
    if (status === "Dipinjam" || status === "Terlambat")
      alert(`Pengembalian dari ${nama} diterima`);
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* TABEL BOOKING */}
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800">
              Daftar Booking & Peminjaman
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px]">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  {[
                    "No",
                    "Nama Anggota",
                    "Email Anggota",
                    "Judul Buku",
                    "Tanggal Pinjam",
                    "Tanggal Kembali",
                    "Status",
                    "Action",
                  ].map((header) => (
                    <th
                      key={header}
                      className="px-6 py-4 text-left text-sm font-semibold text-gray-700"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bookings
                  .filter(
                    (item) =>
                      item.nama
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                      item.email
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase()) ||
                      item.judul
                        .toLowerCase()
                        .includes(searchQuery.toLowerCase())
                  )
                  .map((item, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="px-6 py-5 text-gray-800">{item.no}</td>
                      <td className="px-6 py-5 font-medium text-gray-800">
                        {item.nama}
                      </td>
                      <td className="px-6 py-5 text-gray-600">{item.email}</td>
                      <td className="px-6 py-5 text-gray-800">{item.judul}</td>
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
                      <td className="px-6 py-5">
                        {item.status === "Menunggu Konfirmasi" && (
                          <button
                            onClick={() => handleAction(item.status, item.nama)}
                            className="text-green-600 hover:text-green-800 font-bold"
                          >
                            Konfirmasi
                          </button>
                        )}
                        {item.status === "Menunggu Pengambilan" && (
                          <button
                            onClick={() => handleAction(item.status, item.nama)}
                            className="text-blue-600 hover:text-blue-800 font-bold"
                          >
                            Serahkan
                          </button>
                        )}
                        {(item.status === "Dipinjam" ||
                          item.status === "Terlambat") && (
                          <button
                            onClick={() => handleAction(item.status, item.nama)}
                            className="text-purple-600 hover:text-purple-800 font-bold"
                          >
                            Terima Kembali
                          </button>
                        )}
                        {item.status === "Sudah Kembali" && (
                          <span className="text-gray-400">-</span>
                        )}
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
