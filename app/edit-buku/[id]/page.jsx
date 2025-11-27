// app/edit-buku/[id]/page.jsx
"use client";

import { editBook, getBookById } from "@/lib/actions";
import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { use } from "react"; // TAMBAHAN PENTING!

export default function EditBuku({ params }) {
  const router = useRouter();
  const { id } = use(params); // INI YANG BARU! BUKAN params.id langsung
  const [book, setBook] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBook() {
      const data = await getBookById(id);
      if (data) {
        setBook(data);
        setCoverPreview(data.cover || null);
      }
      setLoading(false);
    }
    if (id) loadBook();
  }, [id]);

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
    if (coverPreview && coverPreview.startsWith("data:image")) {
      formData.set("cover", coverPreview);
    }
    formData.set("id", id);

    const result = await editBook(formData);

    if (result?.success) {
      alert("Buku berhasil diperbarui!");
      router.push("/stok"); // atau /petugas/daftar-buku
    } else {
      alert("Gagal memperbarui buku.");
    }
  }

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  if (!book)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Buku tidak ditemukan
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <form action={action} className="grid lg:grid-cols-12 gap-8">
          {/* KIRI - COVER */}
          <div className="lg:col-span-4">
            <div
              className="relative h-96 border-2 border-dashed border-gray-300 rounded-xl bg-gray-50 overflow-hidden cursor-pointer"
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
                  <p className="text-lg font-medium">Ganti Cover</p>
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

          {/* KANAN - FORM (DATA SUDAH KEISI) */}
          <div className="lg:col-span-8 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-red-600 mb-8">Edit Buku</h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Judul
                </label>
                <input
                  name="judul"
                  required
                  defaultValue={book.judul}
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none text-black"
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
                  defaultValue={book.deskripsi}
                  className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none resize-none text-black"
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
                    defaultValue={book.penulis}
                    className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none text-black"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Penerbit
                  </label>
                  <input
                    name="penerbit"
                    required
                    defaultValue={book.penerbit}
                    className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none text-black"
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
                    defaultValue={book.halaman}
                    className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none text-black"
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
                    defaultValue={book.tanggalTerbit}
                    className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none text-black"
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
                    defaultValue={book.kategori}
                    className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none bg-white text-black"
                  >
                    <option value="" disabled>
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
                    required
                    defaultValue={book.jumlah}
                    className="w-full px-4 py-3 border-b-2 border-gray-300 focus:border-red-500 outline-none text-black"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-6">
                <button
                  type="submit"
                  className="bg-red-600 text-white px-12 py-4 rounded-full font-bold hover:bg-red-700 transition shadow-lg"
                >
                  SIMPAN PERUBAHAN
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
