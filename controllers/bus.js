import Bus from "../models/bus.js";

const busTypeFilters = {
  "A/C": {
    $and: [{ busType: /A\/C/i }, { busType: { $not: /Non/i } }],
  },
  "Non A/C": { busType: /Non/i },
  Sleeper: { busType: /sleeper/i },
  Seater: { busType: /seater/i },
};

const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const searchLocations = async (req, res) => {
  try {
    const q = String(req.query.search || "").trim();
    const match = q
      ? { $regex: escapeRegex(q), $options: "i" }
      : { $exists: true, $ne: "" };
    const [fromCities, toCities] = await Promise.all([
      Bus.distinct("from", { from: match }),
      Bus.distinct("to", { to: match }),
    ]);
    const cities = [...new Set([...fromCities, ...toCities])].sort((a, b) =>
      a.localeCompare(b),
    );

    res.status(200).json({ success: true, data: cities });
  } catch (error) {
    console.error("Error searching locations:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getBusDetails = async (req, res) => {
  try {
    const { busId } = req.params;
    if (!busId) {
      return res.status(400).json({ error: "Bus ID is required" });
    }

    const bus = await Bus.findOne({ busId });

    if (!bus) {
      return res.status(404).json({ error: "Bus not found" });
    }

    res.status(200).json({
      success: true,
      data: {
        busId: bus.busId,
        from: bus.from,
        to: bus.to,
        departureTime: bus.departureTime,
        arrivalTime: bus.arrivalTime,
        duration: bus.duration,
        availableSeats: bus.availableSeats,
        price: bus.price,
        originalPrice: bus.originalPrice,
        company: bus.company,
        busType: bus.busType,
        rating: bus.rating,
        totalReviews: bus.totalReviews,
        badges: bus.badges,
        seats: bus.seats,
      },
    });
  } catch (error) {
    console.error("Error fetching bus details:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const searchBuses = async (req, res) => {
  try {
    const { from, to, date, type = "All" } = req.query;
    if (!from || !to || !date) {
      return res
        .status(400)
        .json({ error: "from, to, and date are required." });
    }
    if (type !== "All" && !busTypeFilters[type]) {
      return res.status(400).json({
        error: "type must be All, A/C, Non A/C, Sleeper, or Seater.",
      });
    }
    const selectedDate = new Date(date);
    const startOfDay = new Date(selectedDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(selectedDate.setHours(23, 59, 59, 999));

    const filter = {
      from,
      to,
      departureTime: { $gte: startOfDay, $lte: endOfDay },
      ...(type === "All" ? {} : busTypeFilters[type]),
    };

    const buses = await Bus.find(filter).sort({ departureTime: 1 });

    res.status(200).json({
      success: true,
      data: buses,
    });
    
  } catch (error) {
    console.error("Error searching buses:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
