// app/api/auth/[...nextauth]/route.js
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { getUserByEmail } from "@/lib/actions";
import bcrypt from "bcryptjs";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await getUserByEmail(credentials.email);
        if (!user) return null;

        const isValid = bcrypt.compareSync(credentials.password, user.password);
        if (!isValid) return null;

        // PASTIKAN return field yang benar
        return {
          id: user.id.toString(),
          email: user.email,
          username: user.username, // ← ini yang penting!
          name: user.username, // boleh sama, biar display name juga ada
          image: user.image || null,
          role: user.role || "Member",
        };
      },
    }),
  ],

  pages: { signIn: "/login" },

  session: { strategy: "jwt" },

  callbacks: {
    async jwt({ token, user }) {
      // Pertama kali login (user ada)
      if (user) {
        token.id = user.id;
        token.username = user.username; // ← simpen username di token
        token.role = user.role;
        token.image = user.image || null;
      }
      return token;
    },

    async session({ session, token }) {
      // Masukin semua data dari token ke session.user
      if (token) {
        session.user.id = token.id;
        session.user.email = token.email;
        session.user.username = token.username; // ← ini yang bener!
        session.user.name = token.username || token.email?.split("@")[0];
        session.user.image = token.image || "/kirin.jpg";
        session.user.role = token.role || "Member";
      }
      return session;
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
