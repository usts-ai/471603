import React from 'react';
import { motion } from 'framer-motion';

interface StepCardProps {
  step: {
    number: number;
    title: string;
    description: string;
    image: string;
    details: string[];
  };
  index: number;
}

const StepCard: React.FC<StepCardProps> = ({ step, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group relative"
    >
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
        <div className="relative h-64 overflow-hidden">
          <motion.img
            src={step.image}
            alt={step.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />
          <div className="absolute top-4 left-4 bg-amber-500 text-amber-900 font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
            {step.number}
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-amber-900 mb-3 group-hover:text-amber-700 transition-colors">
            {step.title}
          </h3>
          <p className="text-gray-700 mb-4 leading-relaxed">{step.description}</p>

          <div className="mt-4">
            <ul className="space-y-2">
              {step.details.map((detail, idx) => (
                <li
                  key={idx}
                  className="text-sm text-gray-600 flex items-start"
                >
                  <span className="text-amber-500 mr-2">•</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StepCard;
