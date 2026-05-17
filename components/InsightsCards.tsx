"use client";

import { motion } from "framer-motion";

const insights = [
  {
    title: "Rainy Evenings",
    text: "Accidents increase sharply during rainy evening hours.",
    color: "text-blue-400",
  },

  {
    title: "Fog Risk",
    text: "Fog conditions reduce visibility and increase crash severity.",
    color: "text-yellow-400",
  },

  {
    title: "Urban Intersections",
    text: "Most incidents occur near crowded urban intersections.",
    color: "text-red-400",
  },

  {
    title: "Late Night Driving",
    text: "High-speed crashes mostly happen after 9 PM.",
    color: "text-green-400",
  },
];

export default function InsightsCards() {
  return (
    <div className="grid md:grid-cols-2 gap-6 mt-10">
      {insights.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.2 }}
          className="bg-[#111827] border border-gray-800 rounded-3xl p-8"
        >
          <h2 className={`text-3xl font-bold ${item.color}`}>{item.title}</h2>

          <p className="text-gray-400 text-lg mt-5 leading-8">{item.text}</p>
        </motion.div>
      ))}
    </div>
  );
}
