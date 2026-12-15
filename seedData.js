export const scheduledLocations = [
  "Delhi",
  "Mumbai",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
  "Chandigarh",
  "Indore",
  "Goa",
  "Nagpur",
  "Patna",
];

export const locations = [
  ...scheduledLocations,
  "Bhopal",
  "Surat",
  "Kochi",
  "Varanasi",
  "Amritsar",
  "Agra",
  "Kanpur",
  "Coimbatore",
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
  "Visakhapatnam",
  "Guwahati",
  "Ranchi",
];

// Max 2 buses per type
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
    busId: "ac_seater_2",
    company: "CityLink Express",
    busType: "A/C Seater",
    price: 949,
    originalPrice: 1149,
    rating: 4.4,
    totalReviews: 610,
    badges: ["Punctual", "Clean Seats"],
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
    busId: "ac_sleeper_2",
    company: "Orange Tours",
    busType: "A/C Sleeper",
    price: 1349,
    originalPrice: 1549,
    rating: 4.6,
    totalReviews: 880,
    badges: ["Premium Sleeper", "Charging Points"],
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
    busId: "non_ac_seater_2",
    company: "Local Ride",
    busType: "Non-A/C Seater",
    price: 549,
    originalPrice: 699,
    rating: 4.0,
    totalReviews: 410,
    badges: ["Budget Friendly", "Frequent Service"],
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
    busId: "non_ac_sleeper_2",
    company: "NightWay Travels",
    busType: "Non-A/C Sleeper",
    price: 849,
    originalPrice: 999,
    rating: 4.3,
    totalReviews: 470,
    badges: ["Overnight", "Wide Berths"],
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
  {
    busId: "ac_seater_sleeper_2",
    company: "Volvo Miles",
    busType: "A/C Seater / Sleeper",
    price: 1599,
    originalPrice: 1899,
    rating: 4.9,
    totalReviews: 1250,
    badges: ["Volvo", "Live Tracking"],
  },
];

// Today (offset 0) through the next 10 days
export const DAY_COUNT = 11;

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
