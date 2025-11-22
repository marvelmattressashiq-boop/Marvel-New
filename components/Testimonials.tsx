import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

export const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-marvel-cream">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-marvel-blue mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-gray-600 text-lg">
            From homes to hotels, across Kerala.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-10 shadow-xl hover:shadow-2xl transition-shadow duration-300 border-t-4 border-marvel-red"
            >
              <Quote className="text-marvel-blue/20 w-12 h-12 mb-6" />
              <p className="text-gray-700 font-medium text-lg italic mb-8 leading-relaxed">
                "{item.quote}"
              </p>
              <div>
                <h5 className="text-marvel-blue font-bold text-lg uppercase tracking-wide">
                  {item.name}
                </h5>
                <span className="text-marvel-red text-sm font-semibold">
                  {item.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};