"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: 1,
    name: "Onion 1 KG",
    price: "$39.99",
    rating: 4.5,
    image: "/image 43.png",
  },
  {
    id: 2,
    name: "Tomato 500 g",
    price: "$39.99",
    rating: 4.5,
    image: "/image 41.png",
  },
  {
    id: 3,
    name: "Potato 1 KG",
    price: "$39.99",
    rating: 4.5,
    image: "/image 44.png",
  },
  {
    id: 4,
    name: "Tomato 500 g",
    price: "$39.99",
    rating: 4.5,
    image: "/image 41.png",
  },
  {
    id: 5,
    name: "Onion 1 KG",
    price: "$39.99",
    rating: 4.5,
    image: "/image 43.png",
  },
  {
    id: 6,
    name: "Tomato 500 g",
    price: "$39.99",
    rating: 4.5,
    image: "/image 41.png",
  },
  {
    id: 7,
    name: "Onion 1 KG",
    price: "$39.99",
    rating: 4.5,
    image: "/image 43.png",
  },
  {
    id: 8,
    name: "Potato 1 KG",
    price: "$39.99",
    rating: 4.5,
    image: "/image 44.png",
  },
  {
    id: 9,
    name: "Potato 1 KG",
    price: "$39.99",
    rating: 4.5,
    image: "/image 44.png",
  },
];

const PopularProducts = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        {/* টাইটেল */}
        <h2 className="text-3xl font-bold text-primary mb-10">
          Popular Products
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* ২. লেফট সাইড ব্যানার কার্ড (Span 4 columns on desktop) */}
          <motion.div
            className="lg:col-span-4 relative overflow-hidden rounded-[32px] bg-gradient-to-br from-green-400 to-green-500 p-8 flex flex-col justify-between min-h-[400px]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative z-10 text-white space-y-4">
              <h3 className="text-4xl font-black italic">30% off</h3>
              <p className="text-sm max-w-[200px] font-medium leading-tight">
                Discover a world of treats, toys, and essentials handpicked for
              </p>
              <Button className="bg-white text-green-600 hover:bg-gray-100 font-bold rounded-xl px-8 py-6 transition-transform hover:scale-105">
                Buy Now
              </Button>
            </div>

            <div className="absolute bottom-0 right-0 w-[80%] h-[70%]">
              <Image
                src="/image 17.png" // আপনার ওই কম্বো ইমেজটি এখানে দিন
                alt="Discount fruits"
                fill
                className="object-contain object-right-bottom"
              />
            </div>
          </motion.div>

          {/* ৩. রাইট সাইড প্রোডাক্ট গ্রিড (Span 8 columns on desktop) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                className="bg-white dark:bg-slate-900 border border-transparent dark:border-slate-800 rounded-3xl p-4 flex items-center gap-4 hover:shadow-xl hover:shadow-primary/5 transition-all group"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                {/* প্রোডাক্ট ইমেজ কন্টেইনার */}
                <div className="w-20 h-20 bg-[#F3EEEA] dark:bg-slate-800 rounded-2xl flex items-center justify-center p-2">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={60}
                    height={60}
                    className="object-contain group-hover:scale-110 transition-transform"
                  />
                </div>

                {/* প্রোডাক্ট ডিটেইলস */}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-[10px] font-bold text-gray-500 dark:text-gray-400">
                      {product.rating}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-foreground line-clamp-1">
                    {product.name}
                  </h4>
                  <p className="text-sm font-black text-gray-800 dark:text-gray-200">
                    {product.price}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;
