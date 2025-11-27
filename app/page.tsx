// app/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Image
              src="/img/logo.png"
              alt="Everest Library"
              width={40}
              height={40}
            />
            <span className="text-xl font-bold text-[#EE6983]">EVEREST</span>
            <span className="text-xl font-bold text-black">LIBRARY</span>
          </div>
          <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
            <Link href="/" className="hover:text-pink-600 transition">
              Home
            </Link>
            <Link href="/" className="hover:text-pink-600 transition">
              Buku
            </Link>
            <Link href="/" className="hover:text-pink-600 transition">
              Pustaka
            </Link>
          </nav>
          <div className="flex gap-3">
            <Link href="/register">
              <button className="px-6 py-2 border border-pink-600 text-pink-600 rounded-full hover:bg-pink-50 transition font-medium">
                REGISTER
              </button>
            </Link>
            <Link href="/register">
              <button className="px-6 py-2 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition font-medium">
                LOGIN
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-pink-100/30"></div>

        {/* Gunung Alfabet */}
        <div className="absolute top-20 left-0 right-0 flex justify-center pointer-events-none">
          <div className="relative">
            <Image
              src="/img/iya.png"
              alt="Alphabet Mountain"
              width={1000}
              height={400}
              className="opacity-80"
            />
          </div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-32">
          <h1 className="text-5xl md:text-7xl font-bold text-[#EE6983] mb-6">
            “ EVERESTLIBRARY “
          </h1>
          <p className="text-lg md:text-xl text-white max-w-2xl mx-auto leading-relaxed">
            EVERESTLIBRARY adalah sistem perpustakaan yang memudahkan pengguna
            untuk meminjam buku yang mereka inginkan
          </p>
          <div className="mt-12 flex flex-col items-center">
            <p className="text-2xl md:text-3xl font-semibold text-white mb-4">
              - Let’s Grasp Your Ability -
            </p>
          </div>
        </div>
      </section>
      {/* Our Book Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-black text-center mb-12">
            - Our Book -
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {[
              {
                img: "/img/loan.png",
                title: "Home Sweet Loan",
                author: "Almira Bastari",
              },
              {
                img: "/img/edu.png",
                title: "Educated (Terdidik): Sebuah Memoar",
                author: "Tara Westover",
              },
              {
                img: "/img/midnight.png",
                title: "The Midnight Library",
                author: "Matt Haig",
              },
              {
                img: "/img/laut.jpg",
                title: "Laut Bercerita",
                author: "Leila S. Chudori",
              },
              {
                img: "/img/ecce.jpg",
                title: "Eccedentesiast",
                author: "Hakun",
              },
            ].map((book, i) => (
              <Link href="/register" key={i} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300">
                  <Image
                    src={book.img}
                    alt={book.title}
                    width={400}
                    height={600}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <p className="mt-4 font-bold text-black text-center text-sm leading-tight">
                  {book.title}
                </p>
                <p className="text-sm text-gray-700 text-center">
                  {book.author}
                </p>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/register">
              <button className="px-12 py-4 bg-pink-600 text-white text-lg font-bold rounded-full hover:bg-pink-700 transition shadow-lg">
                SEE MORE
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Let's Grasp Your Ability */}
      <section className="py-20 bg-gradient-to-r from-pink-50 to-pink-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-black text-center mb-16">
            - Let’s Grasp Your Ability -
          </h2>

          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <Image
                src="/img/land1.png"
                alt="Buku sahabat setia"
                width={300}
                height={300}
                className="mx-auto mb-6 rounded-2xl shadow-xl"
              />
              <p className="text-lg leading-relaxed text-black max-w-md mx-auto font-medium">
                Buku adalah sahabat paling setia rela mendampingi di mana pun
                dan kapan pun tanpa pernah memikirkan dirinya. Sebaik-baik teman
                sepanjang zaman adalah buku
              </p>
            </div>

            <div>
              <Image
                src="/img/land2.png"
                alt="Berbagai pengalaman hidup"
                width={300}
                height={300}
                className="mx-auto mb-6 rounded-2xl shadow-xl"
              />
              <p className="text-lg leading-relaxed text-black max-w-md mx-auto font-medium">
                Perpusweb menyediakan berbagai buku tentang kehidupan dan
                pengalaman dengan orang lain. Itu adalah catatan seumur hidup
                untuk semua generasi.
              </p>
            </div>

            <div>
              <Image
                src="/img/land3.png"
                alt="Teman baru dan lama"
                width={300}
                height={300}
                className="mx-auto mb-6 rounded-2xl shadow-xl"
              />
              <p className="text-lg leading-relaxed text-black max-w-md mx-auto font-medium">
                Membaca buku untuk pertama kalinya seperti berkenalan dengan
                seorang teman baru, membacanya untuk kedua kali seperti bertemu
                dengan teman lama
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white py-12 border-t-4 border-pink-500">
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
              @smktarunabhakti.net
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
                href="https://wa.me/+62811-9892-324"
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
