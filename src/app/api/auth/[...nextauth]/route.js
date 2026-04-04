import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import clientPromise from "@/lib/db";
import bcrypt from "bcrypt";

const handler = NextAuth({
  pages: {
    signIn: "/login",
  },

  session: {
    strategy: "jwt",
  },

  providers: [
    // ======================
    // CREDENTIALS LOGIN
    // ======================
    CredentialsProvider({
      name: "Credentials",

      async authorize(credentials) {
        const client = await clientPromise;
        const db = client.db("nature_platter");

        const user = await db.collection("users").findOne({
          email: credentials.email,
        });

        if (!user) return null;

        const isMatch = await bcrypt.compare(
          credentials.password,
          user.password,
        );

        if (!isMatch) return null;

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
        };
      },
    }),

    // ======================
    // GOOGLE LOGIN
    // ======================
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      async profile(profile) {
        const client = await clientPromise;
        const db = client.db("nature_platter");

        const existingUser = await db.collection("users").findOne({
          email: profile.email,
        });

        if (!existingUser) {
          await db.collection("users").insertOne({
            name: profile.name,
            email: profile.email,
            image: profile.picture,
            role: "user",
          });
        }

        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
        };
      },
    }),
  ],

  // ======================
  // CALLBACKS
  // ======================
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id || user.sub;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
      }
      return session;
    },
  },
});

export { handler as GET, handler as POST };
