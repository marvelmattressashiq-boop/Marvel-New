import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Award } from 'lucide-react';

const stats = [
  {
    icon: <MapPin className="w-8 h-8 mb-4 text-marvel-red" />,
    value: "104",
    label: "Shops Across Kerala",
    desc: "Accessible comfort near you"
  },
  {
    icon: <Calendar className="w-8 h-8 mb-4 text-marvel-red" />,
    value: "20+",
    label: "Years Experience",
    desc: "Mastering the art of sleep"
  },
  {
    icon: <Award className="w-8 h-8 mb-4 text-marvel-red" />,
    value: "100%",
    label: "Factory Direct",
    desc: "Premium quality, honest pricing"
  }
];

export const Stats: React.FC = () => {
  return (
    <section className="py-20 bg-marvel-cream">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex flex-col items-center text-center p-8 bg-white rounded-sm shadow-lg border-b-4 border-marvel-blue hover:border-marvel-red transition-colors duration-300"
            >
              {stat.icon}
              <div className="text-5xl font-serif font-bold text-marvel-blue mb-2">
                {stat.value}
              </div>
              <h3 className="text-lg font-bold uppercase tracking-wide text-gray-800 mb-2">
                {stat.label}
              </h3>
              <p className="text-gray-500 font-light">
                {stat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};