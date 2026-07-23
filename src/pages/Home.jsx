
import DestinationCard from "../components/DestinationCard";
import FeatureCard from "../components/FeatureCard";
import StatsCard from "../components/StatsCard";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const destinations = [
    {
      id: 1,
      title: "Paris",
      country: "France",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600",
    },
    {
      id: 2,
      title: "Tokyo",
      country: "Japan",
      image:
        "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?w=600",
    },
    {
      id: 3,
      title: "Bali",
      country: "Indonesia",
      image:
        "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=600",
    },
  ];

  const filteredDestinations = destinations.filter((destination) =>
    destination.title.toLowerCase().includes(search.toLowerCase())
  );

  const features = [
    {
      id: 1,
      emoji: "✈️",
      title: "Easy Trip Planning",
      description: "Create and organize trips in just a few clicks.",
    },
    {
      id: 2,
      emoji: "💰",
      title: "Budget Tracking",
      description: "Track your travel expenses and stay within budget.",
    },
    {
      id: 3,
      emoji: "🌦️",
      title: "Weather Updates",
      description: "Get live weather information for your destination.",
    },
  ];

  const stats = [
    { id: 1, number: "500+", title: "Destinations", emoji: "🌍" },
    { id: 2, number: "10K+", title: "Happy Travelers", emoji: "😊" },
    { id: 3, number: "25K+", title: "Trips Planned", emoji: "✈️" },
    { id: 4, number: "4.9", title: "User Rating", emoji: "⭐" },
  ];

  const scrollToDestinations = () => {
    document
      .getElementById("destinations")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-white text-gray-900 overflow-x-hidden">


      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600"
          alt="Travel"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center text-white px-6 max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Explore the World
            <br />
            <span className="text-cyan-300">
              One Trip at a Time 🌍
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-200">
            Discover amazing destinations, create personalized itineraries,
            manage your travel budget, and make unforgettable memories.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => navigate("/create-trip")}
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold transition shadow-lg"
            >
              Plan My Trip
            </button>

            <button
              onClick={scrollToDestinations}
              className="border-2 border-white hover:bg-white hover:text-black px-8 py-4 rounded-xl font-semibold transition"
            >
              Explore Destinations
            </button>
          </div>
        </motion.div>
      </section>

      {/* DESTINATIONS */}
      <section
        id="destinations"
        className="max-w-7xl mx-auto py-24 px-6 scroll-mt-20"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Popular Destinations ✈️
        </h2>
        <div className="max-w-xl mx-auto mb-10">
          <input
            type="text"
            placeholder="🔍 Search destination..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl border border-gray-300 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {filteredDestinations.map((d) => (
            <div key={d.id} className="hover:scale-105 transition">
              <DestinationCard {...d} />
            </div>
          ))}

          {filteredDestinations.length === 0 && (
            <div className="col-span-full text-center">
              <h3 className="text-2xl font-bold text-gray-500">
                😢 No destination found
              </h3>

              <p className="mt-2 text-gray-400">
                Try searching for another place.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8 bg-gray-50">
        {features.map((f) => (
          <div
            key={f.id}
            className="hover:-translate-y-2 transition"
          >
            <FeatureCard {...f} />
          </div>
        ))}
      </section>

      {/* STATS */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Travel Statistics 📊
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div
                key={s.id}
                className="hover:scale-105 transition"
              >
                <StatsCard {...s} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-indigo-600 to-blue-500 text-white text-center">
        <h2 className="text-3xl md:text-4xl font-bold">
          Ready to plan your next trip? 🚀
        </h2>

        <p className="mt-4 opacity-90">
          Start organizing your dream vacation today.
        </p>

        <button
          onClick={() => navigate("/create-trip")}
          className="mt-8 bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition"
        >
          Get Started
        </button>
      </section>

      <Footer />
    </div>
  );
}

export default Home;