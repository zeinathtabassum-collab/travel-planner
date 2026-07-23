const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dns = require("dns");
require("dotenv").config();


if (typeof dns.setServers === "function") {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
const mongoURI = process.env.MONGO_URI;
if (!mongoURI) {
  console.error("Error: MONGO_URI is not defined in the environment.");
  process.exit(1);
}

mongoose.connect(mongoURI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => {
    console.error("MongoDB Connection Error:", err.message);
    console.error("Please verify that your current IP address is whitelisted in your MongoDB Atlas cluster: https://www.mongodb.com/docs/atlas/security-whitelist/");
  });

// Trip Schema
const TripSchema = new mongoose.Schema({
  destination: String,
  budget: String,
  date: String,
  image: String,
  favorite: {
    type: Boolean,
    default: false,
  },
});

const Trip = mongoose.model("Trip", TripSchema);

// CREATE TRIP
app.post("/api/trips", async (req, res) => {
  try {
    console.log("Received data:", req.body);

    const trip = await Trip.create(req.body);

    console.log("Saved trip:", trip);

    res.json(trip);
  } catch (error) {
    console.log("Error saving trip:", error);
    res.status(500).json({ message: error.message });
  }
});

// GET TRIPS
app.get("/api/trips", async (req, res) => {
  const trips = await Trip.find();
  res.json(trips);
});

// DELETE TRIP
app.delete("/api/trips/:id", async (req, res) => {
  await Trip.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// UPDATE TRIP
app.put("/api/trips/:id", async (req, res) => {
  try {
    const updatedTrip = await Trip.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTrip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// TOGGLE FAVORITE
app.put("/api/trips/:id/favorite", async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    trip.favorite = !trip.favorite;
    await trip.save();

    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});