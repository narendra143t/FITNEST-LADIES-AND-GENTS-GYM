'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Priya Sharma',
    rating: 5,
    text: 'Amazing gym with excellent trainers! The facilities are top-notch and the staff is very supportive. Highly recommend for ladies looking to get fit.',
  },
  {
    name: 'Rajesh Kumar',
    rating: 5,
    text: 'Best gym in Nandyala! Professional environment, great equipment, and the personal training sessions are worth every penny.',
  },
  {
    name: 'Anjali Reddy',
    rating: 5,
    text: 'Love the inclusive atmosphere. Separate timings and programs for ladies make it comfortable. The results speak for themselves!',
  },
  {
    name: 'Vikram Singh',
    rating: 5,
    text: 'Discipline and dedication are the core here. The trainers push you to your limits but in a safe way. Five stars!',
  },
];

export default function Reviews() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-bold text-center mb-12 text-gray-900"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          What Our Members Say
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-2xl p-6 shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Quote className="w-8 h-8 text-purple-600 mb-4" />
              <p className="text-gray-700 mb-4 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-900">{review.name}</span>
                <div className="flex">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center bg-linear-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-full">
            <div className="flex mr-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-semibold">4.9 Average Rating • 282 Reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}