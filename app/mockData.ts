export const MOCK_USERS = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    trips: 5,
    lastTrip: "Paris",
    status: "Active",
    tripDetails: [
      { id: 101, destination: "Paris", date: "2025-12-15", status: "Completed", amount: "$1,200" },
      { id: 102, destination: "Rome", date: "2025-10-10", status: "Completed", amount: "$900" },
      { id: 103, destination: "Berlin", date: "2025-08-05", status: "Completed", amount: "$1,100" },
    ]
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    trips: 3,
    lastTrip: "Tokyo",
    status: "Inactive",
    tripDetails: [
      { id: 201, destination: "Tokyo", date: "2025-11-20", status: "Completed", amount: "$2,500" },
      { id: 202, destination: "Kyoto", date: "2025-11-25", status: "Completed", amount: "$800" },
    ]
  },
  {
    id: 3,
    name: "Charlie Brown",
    email: "charlie@example.com",
    trips: 12,
    lastTrip: "New York",
    status: "Active",
    tripDetails: [
      { id: 301, destination: "New York", date: "2025-12-01", status: "Upcoming", amount: "$1,500" },
      { id: 302, destination: "Chicago", date: "2025-11-15", status: "Completed", amount: "$700" },
    ]
  },
  {
    id: 4,
    name: "Diana Prince",
    email: "diana@example.com",
    trips: 8,
    lastTrip: "London",
    status: "Active",
    tripDetails: [
      { id: 401, destination: "London", date: "2025-12-20", status: "In Progress", amount: "$1,800" },
      { id: 402, destination: "Oxford", date: "2025-12-22", status: "Upcoming", amount: "$400" },
    ]
  },
];

export const POPULAR_CITIES = [
  { name: "Paris", visits: 1200, trend: "+15%" },
  { name: "Tokyo", visits: 950, trend: "+8%" },
  { name: "New York", visits: 850, trend: "-2%" },
  { name: "London", visits: 700, trend: "+5%" },
  { name: "Bali", visits: 600, trend: "+20%" },
];

export const POPULAR_ACTIVITIES = [
  { name: "Scuba Diving", participants: 450, growth: "+12%" },
  { name: "City Tour", participants: 800, growth: "+3%" },
  { name: "Hiking", participants: 300, growth: "+25%" },
  { name: "Food Tasting", participants: 600, growth: "+10%" },
];

export const TREND_DATA = [
  { month: "Jan", users: 400, bookings: 240 },
  { month: "Feb", users: 300, bookings: 139 },
  { month: "Mar", users: 200, bookings: 980 },
  { month: "Apr", users: 278, bookings: 390 },
  { month: "May", users: 189, bookings: 480 },
  { month: "Jun", users: 239, bookings: 380 },
];
