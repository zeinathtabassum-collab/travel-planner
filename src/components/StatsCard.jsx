import { motion } from "framer-motion";

function StatsCard({ emoji, number, title }) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -8,
      }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 text-center border border-gray-100"
    >
      {/* Icon */}
      <div className="text-5xl mb-5">
        {emoji}
      </div>

      {/* Number */}
      <h2 className="text-4xl font-extrabold text-blue-600">
        {number}
      </h2>

      {/* Title */}
      <p className="mt-3 text-gray-600 font-medium">
        {title}
      </p>
    </motion.div>
  );
}

export default StatsCard;