import { motion } from "framer-motion";

function FeatureCard({ emoji, title, description }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 text-center"
    >
      <div className="w-20 h-20 mx-auto flex items-center justify-center bg-blue-100 rounded-full text-4xl">
        {emoji}
      </div>

      <h3 className="text-2xl font-bold mt-6">
        {title}
      </h3>

      <p className="text-gray-600 mt-4 leading-7">
        {description}
      </p>

      <button className="mt-6 text-blue-600 font-semibold hover:text-blue-800 transition">
        Learn More →
      </button>
    </motion.div>
  );
}

export default FeatureCard;