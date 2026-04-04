import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login", // redirect if not logged in
  },
});

export const config = {
  matcher: ["/product/:path*"], // routes to protect
};
