"use client";

import * as React from "react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Leaf,
  LogOut,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useSession, signOut } from "next-auth/react";
import { signIn } from "next-auth/react";

const navLinks = [
  { title: "Product", href: "/products" },
  { title: "Services", href: "/services" },
  { title: "Contact us", href: "/contact" },
];

const Navbar = () => {
  const { data: session } = useSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 py-4",
        scrolled
          ? "bg-background/80 backdrop-blur-md shadow-sm border-b border-border/40"
          : "bg-transparent",
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Leaf className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
          <div className="flex flex-col">
            <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
              nature
            </span>
            <span className="text-xl font-medium text-primary tracking-wider -mt-1">
              platter
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.title} href={link.href} className="relative group">
              <span className="text-foreground/70 font-medium text-sm group-hover:text-primary transition-colors">
                {link.title}
              </span>
              <motion.span
                className="absolute -bottom-1 left-0 h-0.5 bg-primary rounded-full"
                initial={{ width: 0 }}
                whileHover={{ width: "100%" }}
                transition={{ duration: 0.3 }}
              />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground/70 hover:text-primary hover:bg-primary/10"
            >
              <Search className="w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground/70 hover:text-primary hover:bg-primary/10 relative"
            >
              <ShoppingCart className="w-5" />
            </Button>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            {session ? (
              // ইউজার লগইন থাকলে প্রোফাইল এবং লগআউট বাটন দেখাবে
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 group cursor-pointer">
                  <img
                    src={session.user?.image}
                    alt="User"
                    className="w-9 h-9 rounded-full border-2 border-primary/20 group-hover:border-primary transition-all"
                  />
                  <span className="hidden lg:inline text-sm font-medium text-foreground/80">
                    {session.user?.name?.split(" ")[0]}
                  </span>
                </div>
                <Button
                  onClick={() => signOut()}
                  variant="ghost"
                  size="icon"
                  className="text-red-500 hover:bg-red-50 hover:text-red-600"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <>
                <Link
                  href={"/login"}
                  className={
                    buttonVariants({ variant: "outline", size: "sm" }) +
                    " border-primary text-primary hover:bg-primary/10"
                  }
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className={
                    buttonVariants({ variant: "default", size: "sm" }) +
                    " bg-primary text-white shadow-lg shadow-primary/20"
                  }
                >
                  Register
                </Link>
              </>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden absolute top-full left-0 w-full h-screen bg-background border-t z-40"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="text-foreground/80 text-lg font-medium block">
                    {link.title}
                  </span>
                </Link>
              ))}

              <div className="border-t pt-6 flex flex-col gap-4">
                {session ? (
                  <Button
                    onClick={() => signOut()}
                    className="w-full bg-red-500 text-white"
                  >
                    Logout
                  </Button>
                ) : (
                  <>
                    <Link
                      href={"/login"}
                      className={
                        buttonVariants({ variant: "outline" }) +
                        " w-full border-primary text-primary"
                      }
                    >
                      {" "}
                      Login
                    </Link>

                    <Link
                      href="/register"
                      className={
                        buttonVariants({ variant: "default" }) +
                        " w-full bg-primary"
                      }
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default Navbar;
