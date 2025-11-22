import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const categories = [
  {
    title: "Premium Mattresses",
    desc: "Sleep better with factory-made excellence. Available in orthopedic, memory foam, and luxury hybrid models.",
    bg: "bg-slate-100"
  },
  {
    title: "Furniture Collection",
    desc: "From cozy sofas to elegant cots. Stylish, durable furniture for every space, made with our promise of quality.",
    bg: "bg-slate-100"
  },
  {
    title: "Sleep Accessories",
    desc: "Pillows, protectors, and toppers designed to complete your comfort experience.",
    bg: "bg-slate-100"
  }
];

export const Products: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-marvel-blue text-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-marvel-red font-bold uppercase tracking-widest text-sm mb-4">
            Our Collection
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif text-white mb-6">
            Curated for Your Comfort
          </h3>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Explore our range of handcrafted sleep solutions and furniture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="relative h-80 bg-gray-800 rounded-sm overflow-hidden mb-6 border border-gray-700">
                {/* Placeholder content */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900 group-hover:scale-105 transition-transform duration-700">
                   <span className="text-gray-600 font-serif italic text-xl">{cat.title} Image</span>
                </div>
                
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="px-6 py-2 border border-white text-white uppercase tracking-widest text-xs">View Details</span>
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-2xl font-serif mb-3 group-hover:text-marvel-red transition-colors duration-300">
                    {cat.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed pr-4">
                    {cat.desc}
                  </p>
                </div>
                <ArrowUpRight className="text-gray-500 group-hover:text-white transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};