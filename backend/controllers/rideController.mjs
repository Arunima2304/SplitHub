import Ride from "../models/Ride.mjs";

// Create a new ride
export const createRide = async (req, res) => {
  try {
    const { from, to, date, seats } = req.body;
    if (!from || !to || !date || !seats) {
      return res.status(400).json({ message: "All fields required" });
    }

    const ride = await Ride.create({
      user: req.user.id,
      from,
      to,
      date,
      seats,
    });

    res.status(201).json(ride);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get ride details
export const getRide = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ message: "Ride not found" });
    res.status(200).json(ride);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
