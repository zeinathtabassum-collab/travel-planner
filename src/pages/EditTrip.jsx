import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditTrip() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState({
    destination: "",
    budget: "",
    date: "",
    image: "",
  });

  // Load trip details
  useEffect(() => {
    getTrip();
  }, []);

  const getTrip = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/trips");

      const selectedTrip = res.data.find((t) => t._id === id);

      if (selectedTrip) {
        setTrip(selectedTrip);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Update trip
  const updateTrip = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/trips/${id}`,
        trip
      );

      alert("Trip Updated Successfully!");

      navigate("/trips");
    } catch (error) {
      console.log(error);
      alert("Failed to update trip.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-6 w-96">

        <h1 className="text-2xl font-bold mb-6">
          ✏️ Edit Trip
        </h1>

        <input
          type="text"
          placeholder="Destination"
          value={trip.destination}
          onChange={(e) =>
            setTrip({ ...trip, destination: e.target.value })
          }
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="text"
          placeholder="Budget"
          value={trip.budget}
          onChange={(e) =>
            setTrip({ ...trip, budget: e.target.value })
          }
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="date"
          value={trip.date}
          onChange={(e) =>
            setTrip({ ...trip, date: e.target.value })
          }
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="text"
          placeholder="Image URL"
          value={trip.image}
          onChange={(e) =>
            setTrip({ ...trip, image: e.target.value })
          }
          className="border p-2 w-full mb-5 rounded"
        />

        <button
          onClick={updateTrip}
          className="bg-green-600 text-white w-full py-2 rounded-lg hover:bg-green-700"
        >
          Update Trip
        </button>

      </div>
    </div>
  );
}

export default EditTrip;