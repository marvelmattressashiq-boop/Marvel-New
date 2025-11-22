import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  const benefits = [
    "Precision engineering using modern technology",
    "High-grade premium materials used in every layer",
    "Tested for durability to last decades",
    "Total control over quality and cost"
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Image Area */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 h-[600px] bg-gray-200 relative rounded-sm overflow-hidden group"
          >
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400 font-serif italic">
               About Us Image Placeholder
            </div>
             {/* Decorative border */}
            <div className="absolute inset-4 border border-marvel-blue/10 pointer-events-none"></div>
          </motion.div>

          {/* Content Area */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-marvel-red font-bold uppercase tracking-widest text-sm mb-4">
                About Us
              </h4>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-marvel-blue mb-6 leading-tight">
                Comfort Built By <br /> True Experts
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                At Marvel Mattress & Furnitures, we handcraft every product with care.
                Behind every mattress lies years of craftsmanship. We design, produce,
                and deliver everything ourselves, ensuring you get professional quality
                without the middleman markup.
              </p>

              <ul className="space-y-4 mb-10">
                {benefits.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-marvel-red w-6 h-6 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="p-6 bg-marvel-cream border-l-4 border-marvel-blue">
                <p className="text-marvel-blue font-serif italic text-lg">
                  "That’s how we turn everyday comfort into a long-term investment."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};