'use client';

import { motion } from 'framer-motion';
import { Dumbbell, Users, Target, Heart } from 'lucide-react';

const facilities = [
  {
    icon: Dumbbell,
    title: 'Modern Equipment',
    description: 'State-of-the-art cardio machines, free weights, and resistance equipment for all your training needs.',
    span: 'col-span-1 row-span-1',
  },
  {
    icon: Users,
    title: 'Personal Training',
    description: 'One-on-one sessions with certified trainers tailored to your fitness goals and schedule.',
    span: 'col-span-1 row-span-2',
  },
  {
    icon: Target,
    title: 'Weight Training',
    description: 'Dedicated areas for strength training with proper form guidance and progressive overload programs.',
    span: 'col-span-1 row-span-1',
  },
  {
    icon: Heart,
    title: 'Fitness Programs',
    description: 'Group classes including yoga, HIIT, crossfit, and specialized programs for ladies and gents.',
    span: 'col-span-1 row-span-1',
  },
];

export default function Facilities() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-12 text-gray-900"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Facilities & Training
        </motion.h2>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${facility.span}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <facility.icon className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-gray-900">{facility.title}</h3>
              <p className="text-gray-600 leading-relaxed">{facility.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}