import { motion } from "framer-motion";

function DestinationCard({ image, title, country }) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.03 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover hover:scale-110 transition duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold">{title}</h3>
          <span className="text-yellow-500 font-semibold">⭐ 4.9</span>
        </div>

        <p className="text-gray-500 mt-2">📍 {country}</p>

        <div className="flex justify-between items-center mt-6">
          <div>
            <p className="text-sm text-gray-400">Starting From</p>
            <p className="text-blue-600 text-xl font-bold">$899</p>
          </div>

          <button className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition">
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default DestinationCard;