// app/stok/page.jsx
"use client";

import { useState, useEffect } from "react";
import { getBooks, hapusBook } from "@/lib/actions";
import Link from "next/link";

export default function StokBuku() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBooks();
  }, []);

  async function loadBooks() {
    const data = await getBooks();
    setBooks(data);
    setLoading(false);
  }

  async function handleDelete(id, judul) {
    if (confirm(`Hapus "${judul}"? data tidak akan tersimpan`)) {
      await hapusBook(id);
      loadBooks();
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-4xl font-bold text-pink-800">Stok Buku</h1>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gradient-to-r from-pink-700 to-purple-800 text-white">
              <tr>
                <th className="px-6 py-5">No</th>
                <th className="px-6 py-5">Nama Buku</th>
                <th className="px-6 py-5">Tahun</th>
                <th className="px-6 py-5">Kategori</th>
                <th className="px-6 py-5">Penerbit</th>
                <th className="px-6 py-5">Pengarang</th>
                <th className="px-6 py-5 text-center">Jumlah</th>
                <th className="px-6 py-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book, i) => (
                <tr key={book.id} className="border-b hover:bg-pink-50">
                  <td className="text-black px-6 py-4">{i + 1}</td>
                  <td className="text-black px-6 py-4 font-medium">
                    {book.judul}
                  </td>
                  <td className="text-black px-6 py-4">
                    {book.tahun || new Date(book.tanggalTerbit).getFullYear()}
                  </td>
                  <td className="text-black px-6 py-4 text-pink-600">
                    {book.kategori}
                  </td>
                  <td className="text-black px-6 py-4">{book.penerbit}</td>
                  <td className="text-black px-6 py-4">{book.penulis}</td>
                  <td className="text-black px-6 py-4 text-center font-bold text-green-600">
                    {book.jumlah}
                  </td>
                  <td className=" px-6 py-4 text-center">
                    <div className="flex justify-center gap-3">
                      <Link href={`/edit-buku/${book.id}`}>
                        <button className="text-blue-600 hover:underline">
                          Edit
                        </button>
                      </Link>
                      <button
                        onClick={() => handleDelete(book.id, book.judul)}
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium"
                      >
                        HAPUS
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {/* TOMBOL TAMBAH BUKU — NGAMBANG CANTIK DI KIRI BAWAH */}
      <div className="fixed bottom-6 left-6 z-50">
        <Link
          href="/tambah-buku"
          className="flex items-center gap-3 bg-gradient-to-r from-pink-600 to-purple-700 text-white px-8 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300 transform hover:-translate-y-1"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M12 4v16m8-8H4"
            />
          </svg>
          + Tambah Buku
        </Link>
      </div>
    </div>
  );
}
