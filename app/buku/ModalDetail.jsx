// app/buku/ModalDetail.jsx
"use client";

import Image from "next/image";
import Link from "next/link";

export default function ModalDetail({ book, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-screen overflow-y-auto">
        <div className="flex justify-end p-4">
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-3xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 px-8 pb-10">
          {/* COVER BESAR */}
          <div className="flex justify-center">
            <div className="relative w-80 h-96 shadow-2xl rounded-lg overflow-hidden">
              {book.cover ? (
                <Image
                  src={book.cover}
                  alt={book.judul}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="bg-gradient-to-br from-pink-100 to-pink-200 w-full h-full flex items-center justify-center">
                  <span className="text-9xl">📚</span>
                </div>
              )}
            </div>
          </div>

          {/* DETAIL */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-pink-800">{book.judul}</h2>
            <p className="text-gray-700 leading-relaxed text-justify">
              {book.deskripsi}
            </p>
            <div className="grid grid-cols-2 gap-6 text-gray-700">
              <div>
                <p className="font-semibold text-pink-700">Penulis</p>
                <p>{book.penulis || "-"}</p>
              </div>
              <div>
                <p className="font-semibold text-pink-700">Halaman</p>
                <p>{book.halaman || "-"}</p>
              </div>
              <div>
                <p className="font-semibold text-pink-700">Penerbit</p>
                <p>{book.penerbit || "-"}</p>
              </div>
              <div>
                <p className="font-semibold text-pink-700">Tgl Terbit</p>
                <p>{book.tanggalTerbit || "-"}</p>
              </div>
            </div>
         
            <div className="flex gap-4 pt-6">
              <button
                onClick={() => alert("Buku berhasil dipinjam!")}
                className="bg-[#EE6983] text-white px-8 py-3 rounded-full font-bold hover:bg-pink-700 transition shadow-lg"
              >
                Pinjam Buku
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-pink-200">
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-pink-700">
                  Jumlah buku:
                </span>{" "}
                {book.jumlah} <br />
                <span className="font-semibold text-pink-700">
                  Tersedia:
                </span>{" "}
                {book.jumlah} <br />
                <span className="font-semibold text-pink-700">
                  Sedang dipinjam:
                </span>{" "}
                0
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
