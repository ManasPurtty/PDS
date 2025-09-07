import React, { useState } from "react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function ShopkeeperDashboard() {
  const [stock, setStock] = useState({ rice: 50, wheat: 30, sugar: 20, kerosene: 10 });
  const [inputs, setInputs] = useState({ rice: "", wheat: "", sugar: "", kerosene: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  };

  const handleUpdate = () => {
    setStock({
      rice: Number(inputs.rice) || stock.rice,
      wheat: Number(inputs.wheat) || stock.wheat,
      sugar: Number(inputs.sugar) || stock.sugar,
      kerosene: Number(inputs.kerosene) || stock.kerosene,
    });
    setInputs({ rice: "", wheat: "", sugar: "", kerosene: "" });
  };

  // Sample static stock trend data for last 7 days
  const stockTrend = [
    { day: "Day 1", rice: 10, wheat: 5 },
    { day: "Day 2", rice: 12, wheat: 8 },
    { day: "Day 3", rice: 8, wheat: 6 },
    { day: "Day 4", rice: 15, wheat: 10 },
    { day: "Day 5", rice: 9, wheat: 7 },
    { day: "Day 6", rice: 11, wheat: 9 },
    { day: "Day 7", rice: 14, wheat: 12 },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-100 via-green-50 to-blue-200">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-blue-600 to-green-400 shadow-lg p-6 rounded-r-3xl">
        <h2 className="text-2xl font-extrabold text-white mb-8 tracking-wide drop-shadow">Shop Dashboard</h2>
        <ul className="space-y-6">
          <li className="text-white font-semibold bg-blue-700/80 rounded-lg px-4 py-2 shadow">Dashboard</li>
          <li className="text-white/80 hover:text-white cursor-pointer">Inventory</li>
          <li className="text-white/80 hover:text-white cursor-pointer">Reports</li>
          <li className="text-white/80 hover:text-white cursor-pointer">Settings</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-blue-700 tracking-tight drop-shadow">Stock Management</h1>
          <p className="text-green-700 font-semibold bg-green-100 px-4 py-1 rounded-full shadow">{new Date().toDateString()}</p>
        </header>

        {/* Update Stock */}
        <div className="bg-gradient-to-r from-blue-50 to-green-100 rounded-2xl shadow-lg p-8 mb-8 border border-blue-200">
          <h2 className="text-xl font-bold mb-6 text-blue-800 tracking-wide">Update Stock Levels</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            <input
              type="number"
              name="rice"
              placeholder="Rice (Kg)"
              value={inputs.rice}
              onChange={handleChange}
              className="border-2 border-blue-400 focus:border-blue-600 rounded-lg p-3 text-blue-900 bg-white shadow placeholder:text-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition"
            />
            <input
              type="number"
              name="wheat"
              placeholder="Wheat (Kg)"
              value={inputs.wheat}
              onChange={handleChange}
              className="border-2 border-green-400 focus:border-green-600 rounded-lg p-3 text-green-900 bg-white shadow placeholder:text-green-400 focus:ring-2 focus:ring-green-200 outline-none transition"
            />
            <input
              type="number"
              name="sugar"
              placeholder="Sugar (Kg)"
              value={inputs.sugar}
              onChange={handleChange}
              className="border-2 border-pink-400 focus:border-pink-600 rounded-lg p-3 text-pink-900 bg-white shadow placeholder:text-pink-400 focus:ring-2 focus:ring-pink-200 outline-none transition"
            />
            <input
              type="number"
              name="kerosene"
              placeholder="Kerosene (L)"
              value={inputs.kerosene}
              onChange={handleChange}
              className="border-2 border-gray-400 focus:border-gray-600 rounded-lg p-3 text-gray-900 bg-white shadow placeholder:text-gray-400 focus:ring-2 focus:ring-gray-200 outline-none transition"
            />
          </div>
          <button
            onClick={handleUpdate}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-xl font-bold shadow-lg hover:from-blue-700 hover:to-green-600 transition"
          >
            Update Stock
          </button>
        </div>

        {/* Stock Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="p-6 bg-gradient-to-br from-blue-200 to-blue-50 shadow-lg rounded-2xl text-center">
            <h3 className="font-bold text-blue-800 text-lg mb-2">Rice</h3>
            <p className="text-blue-700 text-xl font-semibold">{stock.rice} kg</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-green-200 to-green-50 shadow-lg rounded-2xl text-center">
            <h3 className="font-bold text-green-800 text-lg mb-2">Wheat</h3>
            <p className="text-green-700 text-xl font-semibold">{stock.wheat} kg</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-pink-200 to-pink-50 shadow-lg rounded-2xl text-center">
            <h3 className="font-bold text-pink-800 text-lg mb-2">Sugar</h3>
            <p className="text-pink-700 text-xl font-semibold">{stock.sugar} kg</p>
          </div>
          <div className="p-6 bg-gradient-to-br from-gray-200 to-gray-50 shadow-lg rounded-2xl text-center">
            <h3 className="font-bold text-gray-800 text-lg mb-2">Kerosene</h3>
            <p className="text-gray-700 text-xl font-semibold">{stock.kerosene} L</p>
          </div>
        </div>

        {/* Stock Trend */}
        <div className="bg-gradient-to-r from-blue-50 to-green-100 rounded-2xl shadow-lg p-8 border border-blue-200">
          <h2 className="text-xl font-bold mb-6 text-blue-800 tracking-wide">Stock Trend (Last 7 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stockTrend}>
              <CartesianGrid stroke="#c7d2fe" />
              <XAxis dataKey="day" stroke="#2563eb" tick={{ fill: '#2563eb', fontWeight: 600 }} />
              <YAxis stroke="#10b981" tick={{ fill: '#10b981', fontWeight: 600 }} />
              <Tooltip contentStyle={{ backgroundColor: '#fff', borderColor: '#2563eb', color: '#2563eb' }} />
              <Line type="monotone" dataKey="rice" stroke="#2563eb" strokeWidth={3} dot={{ r: 5, fill: '#2563eb' }} />
              <Line type="monotone" dataKey="wheat" stroke="#10b981" strokeWidth={3} dot={{ r: 5, fill: '#10b981' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
}
