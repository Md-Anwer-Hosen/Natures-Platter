"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock3, Truck, Sparkles } from "lucide-react";

// সার্ভিস ডাটা - এখান থেকেই কার্ডগুলো তৈরি হবে
const servicesData = [
  {
    id: 1,
    icon: "/fi_2203155.png", // আপনার পাবলিক ফোল্ডারে এই আইকনটি রাখুন
    title: "24/7 Services",
    description:
      "Your health is our priority. We are open around the clock to provide fresh organic produce whenever you need it.",
    bgColor: "bg-[#F3EEEA]", // লাইট মোডের কার্ডের রং
  },
  {
    id: 2,
    icon: "/fi_4459101@2x.png", // আপনার পাবলিক ফোল্ডারে এই আইকনটি রাখুন
    title: "Fast Delivery",
    description:
      "Get your favorite organic products delivered directly to your doorstep with our lightning-fast, eco-friendly delivery service.",
    bgColor: "bg-[#F3EEEA]",
  },
  {
    id: 3,
    icon: "/fi_15893410.png", // আপনার পাবলিক ফোল্ডারে এই আইকনটি রাখুন
    title: "Healthy Products",
    description:
      "Every product is carefully sourced and certified 100% organic, ensuring you get the maximum nutrition and taste.",
    bgColor: "bg-[#F3EEEA]",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // একটির পর একটি কার্ড আসার গ্যাপ
    },
  },
};

// ২. সিঙ্গেল কার্ড ভেরিয়েন্ট (খুবই স্মুথ মুভমেন্ট)
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring", // স্প্রিং অ্যানিমেশন স্মুথনেস বাড়ায়
      stiffness: 70,
      damping: 20,
      duration: 0.8,
    },
  },
};

const Services = () => {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        {/* সেকশন টাইটেল */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-primary">
            Services
          </h2>
          <div className="w-12 h-1 bg-primary/30 rounded-full mt-3" />
        </motion.div>

        {/* কার্ড গ্রিড */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {servicesData.map((service) => (
            <motion.div
              key={service.id}
              variants={cardVariants}
              whileHover={{
                y: -8,
                transition: { duration: 0.3, ease: "easeInOut" },
              }}
              className="relative p-10 rounded-[40px] bg-[#F3EEEA] dark:bg-slate-900/50 border border-transparent dark:border-slate-800 flex flex-col items-center text-center group cursor-pointer"
            >
              {/* আইকন কন্টেইনার - ফ্লোটিং ইফেক্ট */}
              <motion.div
                className="relative mb-10 w-24 h-24 flex items-center justify-center bg-white dark:bg-slate-800 rounded-full shadow-sm"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={80}
                  height={80}
                  className="object-contain"
                />
              </motion.div>

              {/* টেক্সট কন্টেন্ট */}
              <div className="space-y-4">
                <h3 className="text-xl md:text-2xl font-bold text-foreground/90 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-foreground/60 leading-relaxed max-w-[280px] mx-auto">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
