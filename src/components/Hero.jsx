"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen w-full bg-background flex items-center overflow-hidden pt-20 md:pt-0">
      {/* Background Decor - Subtle Gradients */}
      <div className="absolute top-[-10%] right-[-5%] w-[300px] h-[300px] bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[10%] left-[-5%] w-[250px] h-[250px] bg-primary/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* --- LEFT CONTENT --- */}
          <motion.div
            className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 md:space-y-8 order-2 lg:order-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Badge - Responsive Padding */}
            <div className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-2 rounded-full bg-primary/10 border border-primary/20">
              <Leaf className="w-3 h-3 md:w-4 md:h-4 text-primary" />
              <span className="text-[10px] md:text-xs font-bold text-primary uppercase tracking-widest">
                Fresh From Local Farms
              </span>
            </div>

            {/* Main Headline - Responsive Font Sizes */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-foreground leading-[1.1] tracking-tight">
              Purest Flavors <br className="hidden md:block" />
              From <span className="text-primary italic">Nature</span>{" "}
              <br className="hidden lg:block" />
              To Your Platter
            </h1>

            {/* Description - Max width for readability on wide screens */}
            <p className="text-sm md:text-base lg:text-lg text-foreground/70 max-w-[500px] lg:max-w-[450px] leading-relaxed">
              Experience the peak of seasonal freshness. We bring hand-picked,
              organic produce straight to your kitchen with love and care.
            </p>

            {/* CTA Buttons - Full width on small mobile, row on larger devices */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full h-8 sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-7 text-lg shadow-xl shadow-primary/20 group"
              >
                Shop Now
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="w-full sm:w-auto font-bold text-foreground border border-transparent hover:border-primary/20 rounded-full px-8"
              >
                View Menu
              </Button>
            </div>

            {/* Trust Badges - Grid for Mobile, Flex for Desktop */}
            <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-6 border-t border-border/50 w-full lg:w-auto">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span className="text-xs font-semibold text-foreground/80">
                  Certified Organic
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                <span className="text-xs font-semibold text-foreground/80">
                  4.9/5 Rating
                </span>
              </div>
            </div>
          </motion.div>

          {/* --- RIGHT IMAGE --- */}
          <motion.div
            className="relative order-1 lg:order-2 flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Soft Glow behind image */}
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-[80px] scale-75 lg:scale-110 opacity-50" />

            {/* Image Wrapper - Controls size on different screens */}
            <div className="relative w-[280px] sm:w-[350px] md:w-[450px] lg:w-[550px] xl:w-[650px] aspect-square">
              <Image
                src="/heroImage.png"
                alt="Nature's Platter Fresh Vegetables"
                fill
                priority
                className="object-contain drop-shadow-2xl dark:brightness-110"
              />
            </div>

            {/* Floating Info Card - Hidden on very small phones, visible on Tab/Desktop */}
            <motion.div
              className="hidden sm:flex absolute -bottom-4 -left-4 lg:bottom-10 lg:-left-10 bg-background/80 backdrop-blur-md p-4 rounded-2xl border border-border shadow-2xl items-center gap-3"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
            >
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-tighter text-foreground/50 font-bold">
                  Delivery
                </p>
                <p className="text-xs font-black text-foreground">
                  Fastest in Dhaka
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
