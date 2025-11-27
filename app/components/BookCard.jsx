// // app/components/BookCard.jsx
// "use client";

// import Image from "next/image";
// import { useState } from "react";

// // export default function BookCard({ book, showPinjam = false }) {
// //   const [loading, setLoading] = useState(false);

// //   const handlePinjam = async () => {
// //     if (loading || book.stok <= 0) return;

// //     setLoading(true);

// //     try {
// //       const res = await fetch("/api/pinjam", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ bukuId: book.id }),
// //       });

// //       const data = await res.json();

// //       if (data.success) {
// //         alert("Buku berhasil dipinjam! Ambil ke petugas maksimal 2 hari ya!");
// //         window.location.reload();
// //       } else {
// //         alert(data.message || "Gagal meminjam buku");
// //       }
// //     } catch (err) {
// //       alert("Terjadi kesalahan, coba lagi nanti");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

//   return (
//     <div className="text-center">
//       <div
//         className="bg-white rounded shadow-sm overflow-hidden position-relative"
//         style={{ width: "190px", height: "280px" }}
//       >
//         {book.cover ? (
//           <Image
//             src={book.cover}
//             alt={book.judul}
//             fill
//             className="object-cover"
//             sizes="190px"
//           />
//         ) : (
//           <div className="w-100 h-100 d-flex align-items-center justify-content-center bg-light">
//             <i className="bi bi-book fs-1 text-muted"></i>
//           </div>
//         )}

//         {/* Badge stok kalau di katalog user */}
//         {showPinjam && (
//           <div className="position-absolute top-0 end-0 m-2">
//             <span
//               className={`badge rounded-pill ${
//                 book.stok > 0 ? "bg-success" : "bg-danger"
//               }`}
//             >
//               {book.stok > 0 ? `${book.stok} tersedia` : "Habis"}
//             </span>
//           </div>
//         )}
//       </div>

//       <h6 className="mt-3 mb-1 fw-bold">{book.judul}</h6>
//       <small className="text-muted d-block">
//         {book.penulis || "Penulis tidak diketahui"}
//       </small>

//       {/* Tombol Pinjam hanya muncul di halaman katalog user */}
//       {showPinjam && (
//         <button
//           onClick={handlePinjam}
//           disabled={loading || book.stok <= 0}
//           className={`btn mt-2 w-100 ${
//             book.stok > 0
//               ? "btn-primary btn-sm"
//               : "btn-secondary btn-sm disabled"
//           }`}
//         >
//           {loading
//             ? "Memproses..."
//             : book.stok > 0
//             ? "Pinjam Buku"
//             : "Tidak Tersedia"}
//         </button>
//       )}
//     </div>
//   );
// // }
