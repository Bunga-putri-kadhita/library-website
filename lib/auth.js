// // lib/auth.js
// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import bcrypt from "bcryptjs";
// import { getUserByEmail } from "@/lib/actions"; // fungsi ini sebenarnya cari username, namanya aja getUserByEmail

// export const authOptions = {
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         username: { label: "Username", type: "text" },
//         password: { label: "Password", type: "password" },
//         role: { label: "Role", type: "text" },
//       },
//       async authorize(credentials) {
//         if (!credentials?.username || !credentials?.password) return null;

//         // getUserByEmail sebenarnya cari berdasar username (liat di actions.js)
//         const user = await getUserByEmail(credentials.username);

//         if (!user) return null;

//         const passwordValid = await bcrypt.compare(
//           credentials.password,
//           user.password
//         );
//         if (!passwordValid) return null;

//         return {
//           id: user.id,
//           name: user.username,
//           username: user.username,
//           email: user.email,
//           role: credentials.role || "Anggota", // ambil dari form
//         };
//       },
//     }),
//   ],
//   pages: { signIn: "/login" },
//   session: { strategy: "jwt" },
//   callbacks: {
//     jwt: ({ token, user }) => {
//       if (user) token.role = user.role;
//       return token;
//     },
//     session: ({ session, token }) => {
//       session.user.role = token.role;
//       return session;
//     },
//   },
// };

// const handler = NextAuth(authOptions);
// export { handler as GET, handler as POST };
