// app/MainLayout.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import ProfilePopup from "./components/ProfilePopup";
import { usePathname } from "next/navigation";

type Props = {
  children: React.ReactNode;
};
export default function MainLayout({ children }: Props) {
  const pathname = usePathname();

  // TAMBAHIN INI AJA SAYANG → SEMUA HALAMAN /buku-anggota DI-SKIP!
  const noLayout =
    ["/", "/login", "/register", "/buku-anggota", "/buku-anggota/booking"].includes(pathname) ||
    pathname.startsWith("/buku-anggota/");
  if (noLayout) return <>{children}</>;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Image
              src="/img/logo.png"
              alt="Everest Library"
              width={40}
              height={40}
            />
            <span className="text-xl font-bold text-pink-400">EVEREST</span>
            <span className="text-xl font-bold text-black">LIBRARY</span>
          </div>
          <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
            <Link href="/buku/booking" className="hover:text-pink-600 transition">
              Booking
            </Link>
            <Link href="/buku" className="hover:text-pink-600 transition">
              Buku
            </Link>
            <Link href="/stok" className="hover:text-pink-600 transition">
              Stok
            </Link>
          </nav>
          <ProfilePopup />
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 pt-20">{children}</main>

      {/* FOOTER CANTIK KAMU */}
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
