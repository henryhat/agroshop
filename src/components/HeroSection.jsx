import React from 'react'
import { motion } from "framer-motion";
import picture1 from "../assets/picture1.avif";

const HeroSection = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${picture1})` }}
        initial={{ scale: 1 }}
        animate={{ scale: 1.12 }}
        transition={{ duration: 8, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 bg-black/55">
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          <motion.p
            className="text-sm uppercase tracking-widest mb-3"
            style={{ color: "#E9A61A" }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Trusted by farmers across Nigeria
          </motion.p>

          <motion.h1
            className="text-4xl md:text-6xl font-bold text-white leading-tight mb-4 max-w-3xl"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            Everything Your Farm <br />
            <span style={{ color: "#E9A61A" }}>Needs to Thrive</span>
          </motion.h1>
          <motion.p
            className="text-lg text-gray-300 max-w-xl mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
          >
            Agrochemicals, harvest sacks, farm equipment and more — delivered to
            your doorstep.
          </motion.p>
          {/* Buttons */}
          <motion.div
            className="flex gap-4 flex-wrap justify-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <a
              href="/shop"
              className="px-8 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:brightness-110 hover:scale-105"
              style={{ backgroundColor: "#0f623d" }}
            >
              Shop Now
            </a>
            <a
              href="/about"
              className="px-8 py-3 rounded-full font-semibold border border-white text-white hover:bg-white hover:text-black transition-all duration-300"
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection