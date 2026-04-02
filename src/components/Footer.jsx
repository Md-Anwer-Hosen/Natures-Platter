"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Leaf, Phone, MapPin } from "lucide-react";
// Social icons from react-icons
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="relative mt-40">
      {/* --- NEWSLETTER SECTION (Floating) --- */}
      <div className="container mx-auto px-4 md:px-8 absolute left-0 right-0 -top-32 md:-top-40 z-20">
        <motion.div
          className="bg-[#F3EEEA] rounded-[40px] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-[280px] h-[200px] md:w-[400px] md:h-[300px]">
              <Image
                src="/fol.png"
                alt="Grocery Basket"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          <div className="w-full md:w-1/2 space-y-6 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-black text-[#0f172a] tracking-tight">
              Get Grocery News!
            </h2>
            <p className="text-gray-600 font-medium">
              Exclusive training tips, ticks, product deals and more.
            </p>

            <div className="flex flex-col space-y-4 max-w-md mx-auto md:mx-0">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter email...."
                  className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 outline-none text-black"
                />
                <Mail className="absolute right-5 top-4 text-gray-400" />
              </div>
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold py-6 rounded-2xl text-lg w-fit px-10 self-center md:self-start transition-all active:scale-95">
                Subscribe
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* --- MAIN FOOTER (Green) --- */}
      <div className="bg-primary pt-72 pb-12 text-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
            <div className="md:col-span-4 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white rounded-xl">
                  <Leaf className="w-7 h-7 text-primary" />
                </div>
                <div className="leading-none">
                  <span className="text-2xl font-bold block">nature's</span>
                  <span className="text-xl">platter</span>
                </div>
              </div>
              <p className="text-white/80 font-medium leading-relaxed">
                Discover a world of treats, toys, and essentials handpicked for
                your furry friends.
              </p>
            </div>

            <div className="md:col-span-3 md:pl-12 flex flex-col space-y-4">
              <h4 className="text-xl font-bold mb-2">Company</h4>
              {["Product", "Services", "Contact us"].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="hover:translate-x-2 transition-transform opacity-90 hover:opacity-100"
                >
                  {item}
                </Link>
              ))}
            </div>

            <div className="md:col-span-5 md:text-right flex flex-col md:items-end space-y-6">
              <h4 className="text-xl font-bold mb-2">Follow Us</h4>

              {/* --- ফিক্সড সোশ্যাল আইকন সেকশন --- */}
              <div className="flex gap-5">
                <Link
                  href="#"
                  className="p-2 bg-white/10 rounded-full hover:bg-white hover:text-primary transition-all"
                >
                  <FaFacebookF size={22} />
                </Link>
                <Link
                  href="#"
                  className="p-2 bg-white/10 rounded-full hover:bg-white hover:text-primary transition-all"
                >
                  <FaInstagram size={22} />
                </Link>
                <Link
                  href="#"
                  className="p-2 bg-white/10 rounded-full hover:bg-white hover:text-primary transition-all"
                >
                  <FaLinkedinIn size={22} />
                </Link>
                <Link
                  href="#"
                  className="p-2 bg-white/10 rounded-full hover:bg-white hover:text-primary transition-all"
                >
                  <FaYoutube size={22} />
                </Link>
              </div>

              <div className="space-y-2 text-sm pt-4 border-t border-white/10 w-full md:w-auto">
                <p className="flex justify-end items-center gap-2">
                  <MapPin size={16} /> Dhaka, Bangladesh
                </p>
                <p className="flex justify-end items-center gap-2">
                  <Phone size={16} /> +880 123 456789
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
