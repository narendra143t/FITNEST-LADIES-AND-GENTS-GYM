'use client';

import { motion } from 'framer-motion';
import { Star, Award, Users, Trophy } from 'lucide-react';

const reasons = [
  {
    icon: Star,
    title: 'Top Rated',
    description: '4.9-star rating from 282 satisfied members. Excellence in service and results.',
  },
  {
    icon: Award,
    title: 'Certified Trainers',
    description: 'Professional, certified trainers with years of experience in fitness and wellness.',
  },
  {
    icon: Users,
    title: 'Inclusive Environment',
    description: 'Dedicated spaces and programs for both ladies and gents, fostering a supportive community.',
  },
  {
    icon: Trophy,
    title: 'Results Driven',
    description: 'Proven track record of helping members achieve their fitness goals through discipline and dedication.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-4 bg-linear-to-r from-purple-600 to-blue-600 text-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Why Choose FITNEST?
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <reason.icon className="w-16 h-16 mx-auto mb-4 text-yellow-400" />
              <h3 className="text-xl font-semibold mb-3">{reason.title}</h3>
              <p className="text-purple-100 leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}