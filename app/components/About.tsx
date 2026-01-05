'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-5xl font-bold mb-8 text-gray-900"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          About Our Gym
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-gray-600 leading-relaxed mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Welcome to <strong>FITNEST Ladies and Gents Gym</strong>, where fitness meets inclusivity.
          Our state-of-the-art facilities cater to both ladies and gents, providing a supportive
          environment for all fitness levels. Whether you're a beginner or an experienced athlete,
          our expert trainers and modern equipment will help you achieve your fitness goals.
        </motion.p>

        <motion.p
          className="text-lg md:text-xl text-gray-600 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          We believe in discipline, dedication, and delivering results. Join our community and
          transform your body while building lasting healthy habits.
        </motion.p>
      </div>
    </section>
  );
}