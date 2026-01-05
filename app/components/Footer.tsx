'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-4">FITNEST LADIES AND GENTS GYM</h3>
          <p className="text-gray-300 mb-2">ఫిట్నెస్ లేడీస్ అండ్ జెంట్స్ జిమ్</p>

          <div className="mt-8 space-y-2 text-gray-300">
            <p>NK Rd, Salim Nagar, Nandyala, Andhra Pradesh – 518501</p>
            <p>Phone: <a href="tel:09666116116" className="text-purple-400 hover:text-purple-300">096661 16116</a></p>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-700">
            <p className="text-gray-400">&copy; 2026 FITNEST Gym. All rights reserved.</p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}