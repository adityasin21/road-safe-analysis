"use client";

import { useState } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const allData = {
  All: [
    { month: "Jan", accidents: 400 },
    { month: "Feb", accidents: 300 },
    { month: "Mar", accidents: 500 },
    { month: "Apr", accidents: 450 },
    { month: "May", accidents: 600 },
    { month: "Jun", accidents: 550 },
  ],

  Rain: [
    { month: "Jan", accidents: 280 },
    { month: "Feb", accidents: 240 },
    { month: "Mar", accidents: 390 },
    { month: "Apr", accidents: 410 },
    { month: "May", accidents: 480 },
    { month: "Jun", accidents: 430 },
  ],

  Fog: [
    { month: "Jan", accidents: 120 },
    { month: "Feb", accidents: 160 },
    { month: "Mar", accidents: 210 },
    { month: "Apr", accidents: 190 },
    { month: "May", accidents: 250 },
    { month: "Jun", accidents: 230 },
  ],

  Night: [
    { month: "Jan", accidents: 300 },
    { month: "Feb", accidents: 260 },
    { month: "Mar", accidents: 450 },
    { month: "Apr", accidents: 430 },
    { month: "May", accidents: 520 },
    { month: "Jun", accidents: 490 },
  ],
};

const pieData = [
  { name: "Rain", value: 34 },
  { name: "Fog", value: 20 },
  { name: "Night", value: 46 },
];

const COLORS = ["#3B82F6", "#EF4444", "#FACC15"];

export default function ChartsSection() {
  const [selectedFilter, setSelectedFilter] = useState("All");

  return (
    <div className="mt-12">
      {/* FILTER */}

      <div className="mb-8">
        <select
          value={selectedFilter}
          onChange={(e) => setSelectedFilter(e.target.value)}
          className="bg-[#111827] border border-gray-700 px-5 py-3 rounded-2xl outline-none"
        >
          <option value="All">All Conditions</option>

          <option value="Rain">Rain</option>

          <option value="Fog">Fog</option>

          <option value="Night">Night</option>
        </select>
      </div>

      {/* CHARTS */}

      <div className="grid md:grid-cols-2 gap-8">
        {/* LINE CHART */}

        <div className="bg-[#111827] border border-gray-800 rounded-3xl h-[350px] p-6 hover:scale-[1.02] transition duration-300">
          <h2 className="text-2xl font-bold mb-6">Accident Trends</h2>

          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={allData[selectedFilter as keyof typeof allData]}>
              <XAxis dataKey="month" stroke="#9CA3AF" />

              <YAxis stroke="#9CA3AF" />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="accidents"
                stroke="#3B82F6"
                strokeWidth={4}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}

        <div className="bg-[#111827] border border-gray-800 rounded-3xl h-[350px] p-6 hover:scale-[1.02] transition duration-300">
          <h2 className="text-2xl font-bold mb-6">Accident Conditions</h2>

          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={70}
                outerRadius={110}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
