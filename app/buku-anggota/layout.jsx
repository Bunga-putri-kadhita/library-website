// app/buku-anggota/layout.jsx
import Provider from "../Provider";

export default function BukuAnggotaLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-gradient-to-b from-pink-50 to-white">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
