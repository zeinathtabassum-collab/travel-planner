import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Trips() {
  const [trips, setTrips] = useState([]);
  const [search, setSearch] = useState("");

  // Get all trips
  const getTrips = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/trips");
      setTrips(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTrips();
  }, []);

  // Delete trip
  const deleteTrip = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/trips/${id}`);
      alert("Trip Deleted!");
      getTrips();
    } catch (error) {
      console.log(error);
    }
  };

  // Toggle favorite
  const toggleFavorite = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/trips/${id}/favorite`);
      getTrips();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8 transition-colors duration-300">
      <h1 className="text-4xl font-bold text-center mb-8">
        My Trips
      </h1>

      {/* Search */}
      <div className="max-w-md mx-auto mb-8">
        <input
          type="text"
          placeholder="🔍 Search destination..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white rounded-lg p-3"
        />
      </div>

      {/* Trips */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trips
          .filter((trip) =>
            trip.destination.toLowerCase().includes(search.toLowerCase())
          )
          .map((trip) => (
            <div
              key={trip._id}
              className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 text-black dark:text-white"
            >
              {trip.image && (
                <img
                  src={trip.image}
                  alt={trip.destination}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}

              <h2 className="text-2xl font-bold">
                {trip.destination}
              </h2>

              <p className="mt-3">
                💰 Budget: ₹{trip.budget}
              </p>

              <p className="mt-2">
                📅 {trip.date}
              </p>

              <div className="flex flex-wrap gap-3 mt-6">

                <button
                  onClick={() => toggleFavorite(trip._id)}
                  className={`px-4 py-2 rounded-lg text-white ${trip.favorite
                      ? "bg-pink-600"
                      : "bg-gray-500"
                    }`}
                >
                  {trip.favorite ? "❤️ Favorite" : "🤍 Favorite"}
                </button>

                <Link
                  to={`/edit-trip/${trip._id}`}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                >
                  ✏️ Edit
                </Link>

                <button
                  onClick={() => deleteTrip(trip._id)}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  🗑 Delete
                </button>

              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

export default Trips;