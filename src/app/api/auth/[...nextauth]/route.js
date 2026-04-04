import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import clientPromise from "@/lib/db";
import bcrypt from "bcrypt";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      session: {
        strategy: "jwt",
      },

      name: "Credentials",

      //main function--->>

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
  ],
});

export { handler as GET, handler as POST };
