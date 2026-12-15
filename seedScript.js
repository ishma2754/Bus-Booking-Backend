import dotenv from "dotenv";
import mongoose from "mongoose";
import {
  buses,
  generateSeats,
  locations,
  scheduledLocations,
  DAY_COUNT,
} from "./seedData.js";
import Bus from "./models/bus.js";

dotenv.config();

const BATCH_SIZE = 500;

const routeHours = (from, to) => {
  const seed =
    from.length * 13 +
    to.length * 7 +
    from.charCodeAt(0) +
    to.charCodeAt(0);
  return 6 + (seed % 14);
};

const atTime = (dayOffset, hour, minute) => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + dayOffset);
  date.setHours(hour, minute, 0, 0);
  return date;
};

const formatDuration = hours => {
  const wholeHours = Math.floor(hours);
  const minutes = Math.round((hours - wholeHours) * 60);
  return `${wholeHours}h ${String(minutes).padStart(2, "0")}m`;
};

const departureForType = index => {
  const hours = [5, 7, 9, 11, 13, 15, 17, 19, 21, 23];
  const minutes = [0, 15, 30, 45];
  return {
    hour: hours[index % hours.length],
    minute: minutes[index % minutes.length],
  };
};

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to database "${mongoose.connection.name}"`);

    await Bus.deleteMany();
    console.log("Old Bus Data Deleted");

    let batch = [];
    let inserted = 0;

    const flush = async () => {
      if (!batch.length) return;
      await Bus.insertMany(batch, { ordered: false });
      inserted += batch.length;
      batch = [];
      console.log(`Inserted ${inserted} buses`);
    };

    for (const from of scheduledLocations) {
      for (const to of scheduledLocations) {
        if (from === to) continue;

        const hours = routeHours(from, to);

        for (let dayOffset = 0; dayOffset < DAY_COUNT; dayOffset++) {
          buses.forEach((bus, index) => {
            const slot = departureForType(index);
            const departureTime = atTime(dayOffset, slot.hour, slot.minute);
            const arrivalTime = new Date(
              departureTime.getTime() + hours * 60 * 60 * 1000,
            );
            const price = bus.price + hours * 20;

            batch.push({
              busId: `${bus.busId}_${from}_${to}_${dayOffset}`,
              from,
              to,
              departureTime,
              arrivalTime,
              duration: formatDuration(hours),
              availableSeats: 28,
              price,
              originalPrice: bus.originalPrice + hours * 20,
              company: bus.company,
              busType: bus.busType,
              rating: bus.rating,
              totalReviews: bus.totalReviews,
              badges: bus.badges,
              seats: generateSeats(),
            });
          });

          if (batch.length >= BATCH_SIZE) {
            await flush();
          }
        }
      }
    }

    await flush();
    console.log(
      `Database seeded: ${inserted} buses, ${scheduledLocations.length} cities, ${DAY_COUNT} days`,
    );
  } catch (error) {
    console.log("Error seeding database", error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

async function seedLocations() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(`Connected to database "${mongoose.connection.name}"`);

    const [fromCities, toCities] = await Promise.all([
      Bus.distinct("from"),
      Bus.distinct("to"),
    ]);
    const existing = new Set([...fromCities, ...toCities]);
    const missing = locations.filter(city => !existing.has(city));
    const sample = buses[0];
    const seats = generateSeats();
    const documents = missing.map(city => {
      const departureTime = atTime(1, 8, 0);
      const hours = routeHours(city, "Delhi");
      return {
        busId: `loc_${city}_Delhi`,
        from: city,
        to: "Delhi",
        departureTime,
        arrivalTime: new Date(departureTime.getTime() + hours * 60 * 60 * 1000),
        duration: formatDuration(hours),
        availableSeats: 28,
        price: sample.price + hours * 20,
        originalPrice: sample.originalPrice + hours * 20,
        company: sample.company,
        busType: sample.busType,
        rating: sample.rating,
        totalReviews: sample.totalReviews,
        badges: sample.badges,
        seats,
      };
    });

    if (documents.length) {
      await Bus.insertMany(documents);
    }

    const listed = new Set([...existing, ...missing]);
    console.log(
      `Location list: ${listed.size} cities. Added ${documents.length}.`,
    );
  } catch (error) {
    console.log("Error seeding locations", error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

if (process.argv.includes("--locations-only")) {
  seedLocations();
} else {
  seedDatabase();
}
