// // app/dashboard/page.jsx
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/lib/auth";
// import { redirect } from "next/navigation";

// export default async function Dashboard() {
//   const session = await getServerSession(authOptions);

//   if (!session) {
//     redirect("/login");
//   }

//   // Kalau mau cek role admin
//   if (session.user?.role !== "admin") {
//     redirect("/"); // atau ke halaman 403 custom
//   }

//   return (
//     <div className="container py-5">
//       <h1>Selamat datang, Admin {session.user.username}!</h1>
//       <p>Ini halaman dashboard khusus admin.</p>
//     </div>
//   );
// }
