import Image from "next/image";
import Link from "next/link";

export default function Dashboard() {
  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-pink-600 text-2xl">📚</div>
            <h1 className="text-xl font-bold text-pink-800">EVEREST LIBRARY</h1>
          </div>
          <nav className="flex gap-8 items-center">
            <Link
              href="/dashboard"
              className="text-gray-700 hover:text-pink-600 font-medium"
            >
              Buku
            </Link>
            <Link
              href="/booking"
              className="text-gray-700 hover:text-pink-600 font-medium"
            >
              Stok Booking
            </Link>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-pink-300">
              <img
                src="/img/profile.jpg"
                alt="user"
                className="w-full h-full object-cover"
              />
            </div>
          </nav>
        </div>
      </header>

      {/* Daftar Buku */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Contoh 1 buku - copy-paste & ganti src + judul sesuai gambar */}
          <div className="text-center">
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
              <img
                src="/books/home-sweet-loan.jpg"
                alt="Home Sweet Loan"
                className="w-full h-64 object-cover"
              />
            </div>
            <p className="mt-3 font-semibold text-gray-800">Home Sweet Loan</p>
            <p className="text-sm text-gray-600">Almira Bastari</p>
          </div>

          <div className="text-center">
            <div className="bg-gray-100 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
              <img
                src="/books/educated.jpg"
                alt="Educated"
                className="w-full h-64 object-cover"
              />
            </div>
            <p className="mt-3 font-semibold text-gray-800">
              Educated (Terdidik)
            </p>
            <p className="text-sm text-gray-600">Tara Westover</p>
          </div>

          {/* Tambah buku lain sesuai gambar... */}
          {/* Ulangi blok <div className="text-center">... sampai habis */}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-pink-50 mt-20 py-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-gray-700">
          <div>
            <h3 className="font-bold text-pink-800 mb-2">Alamat</h3>
            <p>
              Jl. Pekapuran, RT.02/RW.09, Curug, Kec. Cimanggis, Kota Depok,
              Jawa Barat 16953
            </p>
          </div>
          <div>
            <h3 className="font-bold text-pink-800 mb-2">Contact</h3>
            <p>0811-8892-324</p>
            <p>smktarunabhakti.sch.id</p>
          </div>
          <div>
            <h3 className="font-bold text-pink-800 mb-2">Website</h3>
            <p>www.smktarunabhakti.sch.id</p>
          </div>
          <div className="flex gap-4 justify-center md:justify-start">
            <div className="bg-gray-300 w-10 h-10 rounded-full"></div>
            <div className="bg-gray-300 w-10 h-10 rounded-full"></div>
            <div className="bg-gray-300 w-10 h-10 rounded-full"></div>
            <div className="bg-gray-300 w-10 h-10 rounded-full"></div>
          </div>
        </div>
      </footer>
    </>
  );
}
