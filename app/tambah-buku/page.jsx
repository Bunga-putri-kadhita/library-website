// app/tambah-buku/page.jsx
"use client";

import { tambahBook } from "@/lib/actions";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function TambahBuku() {
  const [coverPreview, setCoverPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setCoverPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("image/")) {
      handleFileChange({ target: { files: [file] } });
    }
  };
async function action(formData) {
  if (coverPreview) formData.set("cover", coverPreview);

  const result = await tambahBook(formData);   // ← terima return value

  if (result?.success) {
    alert(result.message || "Buku berhasil ditambahkan! 📚✨");
  } else {
    alert("Gagal menambahkan buku.");
  }
}

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <form action={action} className="grid lg:grid-cols-12 gap-8">
          {/* KIRI - COVER */}
          <div className="lg:col-span-4">
            <div
              className="relative h-96 lg:h-96 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 overflow-hidden cursor-pointer"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
            >
              {coverPreview ? (
                <Image
                  src={coverPreview}
                  alt="Cover"
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                  <svg
                    className="w-20 h-20 mb-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <p className="text-lg font-medium">Tambahkan Cover</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
              />
            </div>
          </div>

          {/* KANAN - FORM */}
          <div className="lg:col-span-8 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-red-600 mb-8">
              Tambah Buku Baru
            </h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Judul
                </label>
                <input
                  name="judul"
                  required
                  placeholder="masukkan judul"
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none text-black opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Deskripsi
                </label>
                <textarea
                  name="deskripsi"
                  required
                  rows="4"
                  placeholder="masukkan deskripsi"
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none resize-none text-black opacity-50"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Penulis
                  </label>
                  <input
                    name="penulis"
                    required
                    placeholder="nama penulis"
                    className="w-full px-4 py-3 border-b-2 border-gray-300 opacity-50 text-black focus:border-red-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Penerbit
                  </label>
                  <input
                    name="penerbit"
                    required
                    placeholder="nama penerbit"
                    className="w-full px-4 text-black opacity-50 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Halaman
                  </label>
                  <input
                    name="halaman"
                    type="number"
                    required
                    placeholder="lembar halaman"
                    className="w-full px-4 py-3 border-b-2 text-black opacity-50 border-gray-300 focus:border-red-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tanggal Terbit
                  </label>
                  <input
                    name="tanggalTerbit"
                    type="date"
                    required
                    className="w-full px-4 py-3 border-b-2 text-black opacity-50 border-gray-300 focus:border-red-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Kategori
                  </label>
                  <select
                    name="kategori"
                    required
                    className="w-full px-4 py-3 border-b-2 text-black opacity-50 border-gray-300 focus:border-red-500 outline-none bg-white"
                  >
                    <option value="" disabled selected>
                      pilih kategori
                    </option>
                    <option>Fantasi</option>
                    <option>Romansa</option>
                    <option>Rekayasa Perangkat Lunak</option>
                    <option>Animasi</option>
                    <option>Fiksi</option>
                    <option>Histori</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Jumlah Buku
                  </label>
                  <input
                    name="jumlah"
                    type="number"
                    min="1"
                    defaultValue="1"
                    required
                    className="w-full px-4 py-3 border-b-2 text-black opacity-50 border-gray-300 focus:border-red-500 outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-6">
                <button
                  type="submit"
                  className="bg-red-600 text-white px-12 py-4 rounded-full font-bold hover:bg-red-700 transition shadow-lg"
                >
                  TAMBAHKAN
                </button>
                <Link
                  href="/stok"
                  className="px-8 py-4 text-gray-600 hover:text-gray-800 font-medium"
                >
                  Kembali
                </Link>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
