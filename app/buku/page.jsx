// app/buku/page.jsx
"use client";

import { getBooks, tambahBook } from "@/lib/actions";
import Image from "next/image";
import { useState } from "react";
import ModalDetail from "./ModalDetail"; // kita bikin file baru

export default function KatalogBuku() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Ambil data buku
  useState(() => {
    async function loadBooks() {
      const data = await getBooks();
      setBooks(data);
      setIsLoading(false);
    }
    loadBooks();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <div className="container py-12 px-4">
        <h2 className="text-center text-pink-800 text-5xl font-bold mb-12 tracking-tight">
          KATALOG BUKU
        </h2>

        {isLoading ? (
          <div className="text-center py-20">Loading...</div>
        ) : books.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-pink-600 text-2xl font-medium">
              Belum ada buku di katalog.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 justify-items-center">
            {books.map((book) => (
              <div
                key={book.id}
                className="text-center group cursor-pointer"
                onClick={() => setSelectedBook(book)}
              >
                <div className="relative w-48 h-72 mb-4 transition-transform duration-300 group-hover:scale-105">
                  <div className="absolute inset-0 bg-white rounded-lg shadow-xl overflow-hidden">
                    {book.cover ? (
                      <Image
                        src={book.cover}
                        alt={book.judul}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-pink-100 to-pink-200 flex items-center justify-center">
                        <span className="text-6xl text-pink-400">📚</span>
                      </div>
                    )}
                  </div>
                  <div className="absolute -inset-1 bg-pink-300 rounded-lg blur opacity-0 group-hover:opacity-30 transition duration-500"></div>
                </div>

                <h3 className="font-bold text-pink-900 text-lg leading-tight line-clamp-2">
                  {book.judul}
                </h3>
                <p className="text-pink-700 text-sm mt-1">
                  {book.penulis || "Penulis Tidak Diketahui"}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* MODAL DETAIL */}
        {selectedBook && (
          <ModalDetail
            book={selectedBook}
            onClose={() => setSelectedBook(null)}
          />
        )}
      </div>
    </div>
  );
}
