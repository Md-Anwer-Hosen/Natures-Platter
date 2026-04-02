"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const ArrivalOffers = () => {
  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300">
      <div className="container mx-auto px-4 md:px-8">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-primary mb-10 tracking-tight"
        >
          Arrival & Offers
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* --- ডান দিকের ছোট কার্ড (India Gate) --- */}
          {/* --- বাম দিকের বড় কার্ড (Daawat) - আগের মতোই থাকবে, শুধু transition টা স্মুথ করা হয়েছে --- */}
          <motion.div
            className="lg:col-span-2 relative overflow-hidden rounded-[32px] bg-[#164228] p-8 md:p-10 min-h-[300px] flex items-center shadow-xl shadow-green-900/5 transition-all duration-300"
            whileHover={{ y: -5, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.05)" }}
          >
            {/* কন্টেন্ট লেয়ার - বাম দিকে */}
            <div className="relative z-10 w-[60%] sm:w-[55%] space-y-5">
              <div className="relative w-[120px] md:w-[140px] h-[40px] md:h-[50px]">
                <Image
                  src="/image 54.png"
                  alt="Daawat Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>

              <button className="bg-[#66A775] text-white px-6 md:px-7 py-2.5 rounded-xl font-bold text-sm md:text-base hover:bg-[#5da06c] transition-all duration-200 active:scale-95 shadow-lg shadow-black/10">
                Cook Exotic Dishes
              </button>

              <div className="space-y-0.5">
                <p className="text-white/70 text-xs font-semibold uppercase tracking-wider">
                  Special Offer
                </p>
                <h3 className="text-2xl md:text-4xl font-black text-white leading-tight tracking-tight">
                  UP to <span className="text-yellow-400">20% OFF</span>
                </h3>
              </div>
            </div>

            {/* প্রোডাক্ট ইমেজ - ডান দিকে, অ্যাবসলিউট পজিশন */}
            <div className="absolute right-[-2%] bottom-[-5%] w-[45%] h-[110%] pointer-events-none">
              <Image
                src="/dawat.png"
                alt="Daawat Basmati Rice"
                fill
                className="object-contain object-right-bottom drop-shadow-2xl"
              />
            </div>
          </motion.div>

          {/* --- ডান দিকের ছোট কার্ড (India Gate) - নতুন, ফিক্সড ডিজাইন --- */}
          <motion.div
            className="lg:col-span-1 relative overflow-hidden rounded-[32px] bg-[#0F224D] p-8 md:p-10 min-h-[300px] flex items-center shadow-xl shadow-blue-900/5 transition-all duration-300"
            whileHover={{ y: -5, shadow: "0 20px 25px -5px rgb(0 0 0 / 0.05)" }}
          >
            {/* কন্টেন্ট লেয়ার - বাম দিকে, Grid বা Flex দিয়ে ওপাশে ইমেজ বসানোর জায়গা রেখেছি */}
            <div className="relative z-10 w-[60%] space-y-5">
              <div className="relative w-[70px] md:w-[90px] h-[35px] md:h-[45px]">
                <Image
                  src="/image 55.png"
                  alt="India Gate Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>

              <div className="bg-white/10 backdrop-blur-sm border border-white/10 text-white text-[10px] md:text-xs px-4 py-2 rounded-xl inline-block font-bold uppercase tracking-wider shadow-inner">
                World's No.1 Rice
              </div>

              <div className="space-y-0.5">
                <p className="text-white/60 text-xs font-semibold uppercase tracking-wider">
                  Top Deal
                </p>
                <h3 className="text-2xl md:text-3xl font-black text-white leading-tight tracking-tight">
                  UP to <span className="text-blue-300">40% OFF</span>
                </h3>
              </div>
            </div>

            {/* প্রোডাক্ট ইমেজ - ডান দিকে, অ্যাবসলিউট পজিশন দিয়ে কার্ডের ভেতরে অ্যাডজাস্ট করা */}
            <div className="absolute right-[-2%] bottom-[-2%] w-[45%] h-[90%] md:h-[95%] pointer-events-none translate-x-1">
              <Image
                src="/image 52.png"
                alt="India Gate Basmati Rice"
                fill
                className="object-contain object-right-bottom drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ArrivalOffers;
