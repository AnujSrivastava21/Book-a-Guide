import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Dashboard({ user, setToken, setUser, setMode }) {
  const [selectedMonth, setSelectedMonth] = useState("January");

  const monthlyData = {
    January: [
      { name: "Week 1", bookings: 2 },
      { name: "Week 2", bookings: 4 },
      { name: "Week 3", bookings: 3 },
      { name: "Week 4", bookings: 6 },
    ],
    February: [
      { name: "Week 1", bookings: 5 },
      { name: "Week 2", bookings: 3 },
      { name: "Week 3", bookings: 7 },
      { name: "Week 4", bookings: 4 },
    ],
    March: [
      { name: "Week 1", bookings: 6 },
      { name: "Week 2", bookings: 8 },
      { name: "Week 3", bookings: 5 },
      { name: "Week 4", bookings: 9 },
    ],
  };

  const pendingBookings = [
    {
      id: 1,
      name: "Amit Verma",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
      amount: 2000,
      date: "21/08/2026",
    },
    {
      id: 2,
      name: "Priya Sharma",
      image: "https://randomuser.me/api/portraits/women/32.jpg",
      amount: 3500,
      date: "21/08/2026",
    },
    {
      id: 3,
      name: "John Doe",
      image: "https://randomuser.me/api/portraits/men/12.jpg",
      amount: 1500,
      date: "21/08/2026",
    },
  ];

  const chartData = monthlyData[selectedMonth];
  const totalBookings = chartData.reduce((sum, item) => sum + item.bookings, 0);
  const earned = totalBookings * 1000;
  const target = 20000;

  const earningsData = [
    { name: "Earned", value: earned },
    { name: "Remaining", value: Math.max(target - earned, 0) },
  ];

  const clientData = [
    { name: "Mizoram", value: 12 },
    { name: "Assam", value: 8 },
    { name: "Arunachal", value: 6 },
    { name: "Tripura", value: 10 },
    { name: "Nagaland", value: 5 },
  ];

  const totalClients = clientData.reduce((sum, c) => sum + c.value, 0);

  const COLORS = [
    ["#7C3F00", "#A0522D"],
    ["#556B2F", "#6B8E23"],
    ["#8B5E3C", "#A67B5B"],
    ["#3E4E2C", "#728C69"],
    ["#4B2E05", "#8B4513"],
  ];

  const handleAccept = (id) => alert(`Booking ${id} Accepted ✅`);
  const handleReject = (id) => alert(`Booking ${id} Rejected ❌`);

  return (
    <div className="min-h-screen relative p-6 overflow-hidden">

      {/* 🌈 Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e293b]"></div>

      {/* ✨ Glow Effects */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>

      {/* Header */}
      <div className="relative flex justify-between items-center mb-6 text-white">
        <h1 className="text-2xl font-semibold">Dashboard 👋</h1>

        <button
          onClick={() => {
            setToken("");
            setUser(null);
            setMode("home");
          }}
          className="bg-white/10 border border-white/20 px-4 py-2 rounded-lg hover:bg-white/20 transition"
        >
          Logout
        </button>
      </div>

      {/* ROW 1 */}
      <div className="relative flex flex-col md:flex-row gap-6">

        {/* Line Chart */}
        <div className="w-full md:w-[65%] backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-2xl text-white">
          <div className="flex justify-between mb-4">
            <h2>{selectedMonth} Bookings</h2>

            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-white/20 p-2 rounded"
            >
              {Object.keys(monthlyData).map((m) => (
                <option key={m} value={m} className="text-black">
                  {m}
                </option>
              ))}
            </select>
          </div>

          <div className="h-72">
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="#E0F2FE" />
                <YAxis stroke="#E0F2FE" />
                <Tooltip />
                <Line type="monotone" dataKey="bookings" stroke="#38BDF8" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profile */}
        <div className="w-full md:w-[35%] backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-2xl text-white shadow-xl">
          <h2 className="text-xl font-semibold mb-4">Your Profile</h2>

          <div className="flex justify-center mb-4">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              className="w-28 h-32 object-cover rounded-lg border border-white/30 shadow-md"
            />
          </div>

          <div className="text-sm space-y-2 text-gray-200">
            <p><span className="text-white font-semibold">Name:</span> {user?.name || "Rahul Sharma"}</p>
            <p><span className="text-white font-semibold">Email:</span> {user?.email || "rahul@gmail.com"}</p>
            <p><span className="text-white font-semibold">Location:</span> Manali</p>
            <p><span className="text-white font-semibold">Languages:</span> Hindi, English</p>
          </div>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="mt-4 flex flex-col md:flex-row gap-4">

        {/* Earnings */}
        <div className="w-full md:w-[32%] backdrop-blur-xl bg-white/10 border border-white/20 p-4 rounded-2xl text-white">
          <h2 className="text-sm mb-2">Earnings 💰</h2>

          <ResponsiveContainer height={150}>
            <PieChart>
              <Pie data={earningsData} dataKey="value" innerRadius={40} outerRadius={65}>
                <Cell fill="#38BDF8" />
                <Cell fill="#E0F2FE" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Clients */}
        <div className="w-full md:w-[32%] backdrop-blur-xl bg-white/10 border border-white/20 p-4 rounded-2xl text-white">
          <h2 className="text-sm mb-2">Client Locations 🌍</h2>

          <ResponsiveContainer height={180}>
            <PieChart>
              <Pie data={clientData} dataKey="value" innerRadius={45} outerRadius={70}>
                {clientData.map((_, i) => (
                  <Cell key={i} fill={`url(#g-${i})`} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Placeholder */}
        <div className="w-full md:w-[32%] bg-white/10 border border-white/20 p-4 rounded-2xl text-white flex items-center justify-center">
          Coming Soon 🚀
        </div>
      </div>

      {/* ROW 3 - Pending */}
      <div className="mt-6 backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-2xl text-white shadow-xl">
  <h2 className="text-lg mb-5 font-semibold tracking-wide">
    Pending Bookings ⏳
  </h2>

  <div className="space-y-4">
    {pendingBookings.map((b) => (
      <div
        key={b.id}
        className="flex items-center justify-between bg-white/5 border border-white/10 p-4 rounded-xl hover:bg-white/10 transition"
      >
        {/* 👤 User Info */}
        <div className="flex items-center gap-4">
          <img
            src={b.image}
            className="w-12 h-12 rounded-full object-cover border border-white/20"
          />

          <div>
            <p className="font-medium">{b.name}</p>
            <p className="text-sm text-gray-300">₹{b.amount}</p>
            <p className="text-xs text-gray-400">{b.date}</p>
          </div>
        </div>

        {/* 🎯 Actions */}
        <div className="flex gap-2">
          <button
            onClick={() => handleAccept(b.id)}
            className="px-3 py-1 text-sm rounded-lg bg-green-500/20 border border-green-400/30 text-green-200 hover:bg-green-500/30 transition"
          >
            Accept
          </button>

          <button
            onClick={() => handleReject(b.id)}
            className="px-3 py-1 text-sm rounded-lg bg-red-500/20 border border-red-400/30 text-red-200 hover:bg-red-500/30 transition"
          >
            Reject
          </button>
        </div>
      </div>
    ))}
  </div>
</div>
    </div>
  );
}