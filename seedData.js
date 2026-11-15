export const scheduledLocations = [
  "Lucknow",
  "Delhi",
  "Mumbai",
  "Bangalore",
  "Jaipur",
];

export const locations = [
  ...scheduledLocations,
  "Chennai",
  "Kolkata",
  "Hyderabad",
  "Pune",
  "Ahmedabad",
  "Indore",
  "Surat",
  "Nagpur",
  "Patna",
  "Bhopal",
  "Chandigarh",
  "Goa",
  "Visakhapatnam",
  "Guwahati",
  "Ranchi",
  "Agra",
  "Varanasi",
  "Kanpur",
  "Kochi",
  "Coimbatore",
  "Amritsar",
  "Dehradun",
  "Udaipur",
  "Bhubaneswar",
  "Raipur",
  "Nashik",
  "Vadodara",
  "Madurai",
  "Vijayawada",
  "Gwalior",
  "Prayagraj",
  "Noida",
  "Ghaziabad",
  "Gurugram",
  "Jammu",
  "Puducherry",
  "Mangaluru",
  "Jodhpur",
  "Mysuru",
  "Thiruvananthapuram",
  "Srinagar",
  "Shimla",
  "Manali",
  "Haridwar",
  "Ludhiana",
  "Jabalpur",
  "Ajmer",
  "Kota",
  "Bareilly",
  "Gorakhpur",
  "Mathura",
  "Rishikesh",
  "Siliguri",
  "Shillong",
  "Tirupati",
];

export const buses = [
  {
    busId: "ac_seater",
    company: "Sethi Yatra",
    busType: "A/C Seater",
    price: 899,
    originalPrice: 1099,
    rating: 4.5,
    totalReviews: 720,
    badges: ["Comfortable Ride", "Well Maintained"],
  },
  {
    busId: "ac_sleeper",
    company: "RedBus Travels",
    busType: "A/C Sleeper",
    price: 1299,
    originalPrice: 1499,
    rating: 4.7,
    totalReviews: 950,
    badges: ["Highly Rated", "New Bus"],
  },
  {
    busId: "non_ac_seater",
    company: "GoBus",
    busType: "Non-A/C Seater",
    price: 599,
    originalPrice: 749,
    rating: 4.2,
    totalReviews: 530,
    badges: ["Affordable", "Great Service"],
  },
  {
    busId: "non_ac_sleeper",
    company: "GreenLine Travels",
    busType: "Non-A/C Sleeper",
    price: 799,
    originalPrice: 949,
    rating: 4.1,
    totalReviews: 400,
    badges: ["Budget Friendly", "Good Seats"],
  },
  {
    busId: "ac_seater_sleeper",
    company: "National Express",
    busType: "A/C Seater / Sleeper",
    price: 1499,
    originalPrice: 1799,
    rating: 4.8,
    totalReviews: 1100,
    badges: ["Premium Experience", "Fast Service"],
  },
];

export const DAY_COUNT = 15;

export const generateSeats = () => {
  const seats = [];
  for (let i = 1; i <= 28; i++) {
    let seatType;

    if (i > 24) {
      seatType = i % 4 === 1 ? "window" : "side";
    } else {
      seatType = i % 4 === 1 ? "window" : i % 4 === 2 ? "path" : "side";
    }

    seats.push({
      seat_id: i,
      type: seatType,
      booked: false,
    });
  }
  return Array(7)
    .fill()
    .map((_, row) => seats.slice(row * 4, row * 4 + 4));
};
