// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import MainLayout from "./MainLayout";
import Provider from "./Provider";

export const metadata: Metadata = {
  title: "Everest Library",
  description: "Perpustakaan Digital SMK Taruna Bhakti",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen flex flex-col">
        <Provider>
          {/* TRIK PALING GAMPANG & AMAN: cek dari children aja */}
          {String(children).includes('id="anggota-page"') ? (
            // Kalau halaman anggota → GA PAKE MainLayout
            children
          ) : (
            // Kalau bukan → pake MainLayout (petugas)
            <MainLayout>{children}</MainLayout>
          )}
        </Provider>
      </body>
    </html>
  );
}
