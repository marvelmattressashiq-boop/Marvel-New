import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-marvel-blue overflow-hidden pt-20">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-marvel-red rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-blue-600 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-marvel-red font-medium tracking-[0.2em] uppercase mb-4">
            Factory Direct • Up to 50% Off
          </h2>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-marvel-white leading-tight mb-6">
            Comfort You Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Feel</span>.
          </h1>
          <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
            No middlemen. No inflated prices. Just genuine, handcrafted orthopedic luxury built to last, straight from our factory to your home.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#products"
              className="px-8 py-4 bg-marvel-red hover:bg-red-800 text-white transition-all duration-300 rounded-sm font-medium tracking-wide flex items-center justify-center gap-2 group"
            >
              View Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-gray-600 text-white hover:border-marvel-white hover:bg-white/5 transition-all duration-300 rounded-sm font-medium tracking-wide text-center"
            >
              Visit Our Outlets
            </a>
          </div>
        </motion.div>

        {/* Image Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-[500px] w-full bg-gray-800 rounded-lg overflow-hidden group border border-gray-700 flex items-center justify-center"
        >
             <div className="text-center p-8">
                 <p className="text-gray-500 font-serif italic text-2xl mb-2">Hero Image Placeholder</p>
                 <p className="text-gray-600 text-sm uppercase tracking-widest">Premium Bedroom Setup</p>
             </div>
            {/* Decorative overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-marvel-blue via-transparent to-transparent opacity-60"></div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-500"
      >
        <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gray-500 to-transparent"></div>
      </motion.div>
    </section>
  );
};