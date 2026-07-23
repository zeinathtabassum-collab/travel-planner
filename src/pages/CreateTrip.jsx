import { useState } from "react";
import axios from "axios";

function CreateTrip() {
  const [trip, setTrip] = useState({
    destination: "",
    budget: "",
    date: "",
    image: "",
  });

  const saveTrip = async () => {
    try {
      await axios.post("http://localhost:5000/api/trips", trip);

      alert("Trip Saved Successfully!");

      setTrip({
        destination: "",
        budget: "",
        date: "",
        image: "",
      });
    } catch (error) {
      console.log(error);
      alert("Failed to save trip.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 shadow-lg rounded-xl w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Create Trip
        </h1>

        {/* Destination */}
        <input
          type="text"
          placeholder="Destination"
          className="border p-2 w-full mb-3 rounded"
          value={trip.destination}
          onChange={(e) =>
            setTrip({ ...trip, destination: e.target.value })
          }
        />

        {/* Budget */}
        <input
          type="number"
          placeholder="Budget"
          className="border p-2 w-full mb-3 rounded"
          value={trip.budget}
          onChange={(e) =>
            setTrip({ ...trip, budget: e.target.value })
          }
        />

        {/* Date */}
        <input
          type="date"
          className="border p-2 w-full mb-3 rounded"
          value={trip.date}
          onChange={(e) =>
            setTrip({ ...trip, date: e.target.value })
          }
        />

        {/* Image URL */}
        <input
          type="text"
          placeholder="Paste Image URL"
          className="border p-2 w-full mb-4 rounded"
          value={trip.image}
          onChange={(e) =>
            setTrip({ ...trip, image: e.target.value })
          }
        />

        {/* Save Button */}
        <button
          onClick={saveTrip}
          className="bg-blue-600 text-white w-full py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Save Trip
        </button>
      </div>
    </div>
  );
}

export default CreateTrip;