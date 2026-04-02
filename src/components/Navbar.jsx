"use client";

import * as React from "react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingCart, User, Menu, X, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { title: "Product", href: "/products" },
  { title: "Services", href: "/services" },
  { title: "Contact us", href: "/contact" },
];

const Navbar = () => {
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
              <Search className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground/70 hover:text-primary hover:bg-primary/10 relative"
            ></Button>
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <Button
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10 hover:text-primary"
            >
              <span>Login</span>
            </Button>
            <Button className="bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20">
              Register
            </Button>
          </div>

          {/* মোবাইল মেনু বাটন */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-foreground hover:bg-primary/10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="md:hidden absolute top-full left-0 w-full h-screen bg-background border-t border-border z-40"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.title}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="text-foreground/80 text-lg font-medium hover:text-primary transition-colors block">
                    {link.title}
                  </span>
                </Link>
              ))}

              <div className="border-t border-border pt-6 flex flex-col gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="justify-start gap-2 text-foreground/70 px-0"
                ></Button>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary"
                >
                  Login
                </Button>
                <Button className="w-full bg-primary text-white">
                  Register
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// একটি ছোট হেল্পার ফাংশন যদি আপনার lib/utils এ না থাকে
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default Navbar;
