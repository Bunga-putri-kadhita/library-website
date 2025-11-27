// app/buku-anggota/page.jsx
"use client";

import { getBooks } from "@/lib/actions";
import Image from "next/image";
import { useState, useEffect } from "react";
import ModalDetail from "@/app/buku/ModalDetail";
import Link from "next/link";
import dynamic from "next/dynamic";

// ProfilePopup langsung pake dynamic + loading skeleton biar ga item putih
const ProfilePopup = dynamic(() => import("@/app/components/ProfilePopup"), {
  ssr: false,
  loading: () => (
    <div className="w-12 h-12 rounded-full bg-pink-200 animate-pulse ring-4 ring-pink-300" />
  ),
});

export default function BukuAnggota() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function load() {
      const data = await getBooks();
      setBooks(data);
      setLoading(false);
    }
    load();
  }, []);

  const filteredBooks = books.filter(
    (book) =>
      book.judul?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.penulis?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* NAVBAR ANGGOTA */}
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
              <span className="font-bold text-xl  text-black">LIBRARY</span>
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

            <div className="flex items-center gap-8">
              <Link
                href="/buku-anggota/booking"
                className="text-lg font-medium text-gray-700 hover:text-[#850E35] hidden sm:block"
              >
                Buku
              </Link>
              <Link
                href="/buku-anggota/booking"
                className="text-lg font-medium text-gray-700 hover:text-[#850E35] hidden sm:block"
              >
                Booking
              </Link>
              <ProfilePopup />
            </div>
          </div>
        </div>
      </header>

      {/* KATALOG */}
      <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-4xl md:text-5xl font-bold text-pink-800 mb-12">
            KATALOG BUKU
          </h2>

          {loading ? (
            <p className="text-center text-pink-600 text-xl">Loading...</p>
          ) : filteredBooks.length === 0 ? (
            <p className="text-center text-pink-600 text-2xl">
              {searchQuery ? "Buku tidak ditemukan" : "Belum ada buku."}
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
              {filteredBooks.map((book) => (
                <div
                  key={book.id}
                  className="cursor-pointer group"
                  onClick={() => setSelectedBook(book)}
                >
                  <div className="relative w-full pt-[140%] mb-3 overflow-hidden rounded-lg shadow-lg">
                    {book.cover ? (
                      <Image
                        src={book.cover}
                        alt={book.judul}
                        fill
                        className="object-cover group-hover:scale-105 transition duration-300"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-pink-200 flex items-center justify-center">
                        <span className="text-6xl">📚</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-semibold text-pink-900 text-sm line-clamp-2">
                    {book.judul}
                  </h3>
                  <p className="text-pink-600 text-xs mt-1">
                    {book.penulis || "Penulis tidak diketahui"}
                  </p>
                </div>
              ))}
            </div>
          )}

          {selectedBook && (
            <ModalDetail
              book={selectedBook}
              onClose={() => setSelectedBook(null)}
            />
          )}
        </div>
      </div>

      {/* FOOTER CANTIK KAMU */}
      <footer className="bg-white py-12 border-t-4 border-[#EE6983]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-gray-700">
          <div>
            <h3 className="font-bold text-pink-800 mb-2">Alamat</h3>
            <p>
              Jl. Pekapuran, RT.02/RW.06, Curug, Kec. Cimanggis, Kota Depok,
              <br />
              Jawa Barat 16953
            </p>
          </div>
          <div>
            <h3 className="font-bold text-pink-800 mb-2">Contact</h3>
            <p>
              0811-9892-324
              <br />
              startbhakti.official
              <br />
              @smktarunbhakti.net
            </p>
          </div>
          <div className="text-center md:text-right text-pink-800">
            <a
              href="https://smktarunabhakti.sch.id/"
              className="font-semibold mb-2 block"
            >
              www.smktarunabhakti.sch.id
            </a>
            <div className="flex justify-center md:justify-end gap-4 mt-4">
              <a
                href="https://www.instagram.com/starbhak.official"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/img/insta.png"
                  alt="Instagram"
                  width={40}
                  height={40}
                  className="rounded-lg shadow-md hover:shadow-xl transition-shadow"
                />
              </a>
              <a
                href="https://www.tiktok.com/@starbhak.official"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/img/tiktok.png"
                  alt="TikTok"
                  width={40}
                  height={40}
                  className="rounded-lg shadow-md hover:shadow-xl transition-shadow"
                />
              </a>
              <a
                href="https://wa.me/+628119892324"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="/img/wa.png"
                  alt="WhatsApp"
                  width={40}
                  height={40}
                  className="rounded-lg shadow-md hover:shadow-xl transition-shadow"
                />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
