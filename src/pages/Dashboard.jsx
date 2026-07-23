import { Link } from "react-router-dom";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const budgetData = {
    labels: ["Goa", "Kashmir", "Dubai", "Manali", "Kerala"],
    datasets: [
      {
        label: "Budget (₹)",
        data: [15000, 35000, 80000, 20000, 18000],
        backgroundColor: [
          "#3B82F6",
          "#10B981",
          "#F59E0B",
          "#EF4444",
          "#8B5CF6",
        ],
      },
    ],
  };

  const tripsData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Trips Planned",
        data: [2, 4, 1, 5, 3, 6],
        borderColor: "#2563EB",
        backgroundColor: "#93C5FD",
        fill: false,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold mb-2">
        Welcome Back 👋
      </h1>

      <p className="text-gray-600 mb-8">
        Plan, manage and explore your trips.
      </p>

      {/* Statistics */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-500">Total Trips</h3>
          <p className="text-3xl font-bold mt-2">12</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-500">Budget</h3>
          <p className="text-3xl font-bold mt-2">₹85,000</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-500">Countries</h3>
          <p className="text-3xl font-bold mt-2">5</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-gray-500">Upcoming</h3>
          <p className="text-3xl font-bold mt-2">3</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-10 bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6">
          Quick Actions
        </h2>

        <div className="flex flex-wrap gap-4">
          <Link
            to="/create-trip"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            ➕ Create Trip
          </Link>

          <Link
            to="/trips"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            🧳 My Trips
          </Link>

          <Link
            to="/profile"
            className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700"
          >
            👤 Profile
          </Link>
        </div>
      </div>

      {/* Upcoming Trips */}
      <div className="mt-10 bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold mb-6">
          Upcoming Trips
        </h2>

        <div className="space-y-4">
          <div className="border rounded-lg p-4">
            <h3 className="font-bold text-xl">📍 Goa</h3>
            <p>📅 15 August 2026</p>
            <p>💰 ₹12,000</p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-bold text-xl">📍 Kashmir</h3>
            <p>📅 22 September 2026</p>
            <p>💰 ₹30,000</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-8 mt-10">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">
            💰 Budget Overview
          </h2>

          <Bar data={budgetData} />
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">
            📈 Trips Per Month
          </h2>

          <Line data={tripsData} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;