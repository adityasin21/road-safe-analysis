"use client";

import { motion } from "framer-motion";

export default function AnalyticsSummary() {
  return (
    <div className="mt-12">
      <h2 className="text-5xl font-bold mb-10">Analytics Discoveries</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-[#111827] border border-gray-800 rounded-3xl p-8"
        >
          <h3 className="text-3xl font-bold text-red-400">68%</h3>

          <p className="text-gray-400 mt-5 text-lg leading-8">
            Most severe crashes occur during low-visibility conditions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-[#111827] border border-gray-800 rounded-3xl p-8"
        >
          <h3 className="text-3xl font-bold text-blue-400">Peak Hours</h3>

          <p className="text-gray-400 mt-5 text-lg leading-8">
            Accident frequency rises significantly between 6 PM and 9 PM.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="bg-[#111827] border border-gray-800 rounded-3xl p-8"
        >
          <h3 className="text-3xl font-bold text-green-400">Highway Risk</h3>

          <p className="text-gray-400 mt-5 text-lg leading-8">
            High-speed highways show greater fatality probability.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
