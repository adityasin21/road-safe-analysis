"use client";
import Link from "next/link";

import Sidebar from "@/components/Sidebar";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const injuryData = [
  { type: "Minor", cases: 420 },
  { type: "Serious", cases: 180 },
  { type: "Fatal", cases: 65 },
];

const ageData = [
  { group: "18-25", value: 240 },
  { group: "26-40", value: 310 },
  { group: "41-60", value: 190 },
  { group: "60+", value: 90 },
];

const vehicleData = [
  { name: "Cars", value: 55 },
  { name: "Bikes", value: 25 },
  { name: "Trucks", value: 20 },
];

const COLORS = ["#3B82F6", "#EF4444", "#FACC15"];

export default function InjuryAnalysisPage() {
  return (
    <main className="bg-[#0B1220] text-white min-h-screen flex">
      <Sidebar />

      <section className="flex-1 p-6 md:p-10 pt-24 md:pt-10">
        {/* PAGE HEADER */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h1 className="text-5xl font-bold">Injury Analysis</h1>

            <p className="text-gray-400 text-xl mt-4">
              Analyze injury severity, age groups, and vehicle impact patterns.
            </p>
          </div>

          {/* FILTER */}

          <select className="bg-[#111827] border border-gray-700 px-5 py-3 rounded-2xl outline-none">
            <option>All Conditions</option>

            <option>Rain</option>

            <option>Fog</option>

            <option>Night</option>
          </select>
        </div>

        {/* STATS CARDS */}

        <div className="grid md:grid-cols-4 gap-6 mt-12">
          <div className="glow-card bg-[#111827] border border-gray-800 rounded-3xl p-8">
            <h3 className="text-gray-400">Total Injuries</h3>

            <p className="text-5xl font-bold text-blue-400 mt-4">665</p>
          </div>

          <div className="glow-card glow-card-red bg-[#111827] border border-gray-800 rounded-3xl p-8">
            <h3 className="text-gray-400">Fatal Cases</h3>

            <p className="text-5xl font-bold text-red-400 mt-4">65</p>
          </div>

          <div className="glow-card glow-card-yellow bg-[#111827] border border-gray-800 rounded-3xl p-8">
            <h3 className="text-gray-400">Hospitalized</h3>

            <p className="text-5xl font-bold text-yellow-400 mt-4">214</p>
          </div>

          <div className="glow-card glow-card-green bg-[#111827] border border-gray-800 rounded-3xl p-8">
            <h3 className="text-gray-400">High Risk Age</h3>

            <p className="text-4xl font-bold text-green-400 mt-4">26 - 40</p>
          </div>
        </div>

        {/* CHARTS */}

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* BAR CHART */}

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 h-[350px]">
            <h2 className="text-2xl font-bold mb-6">Injury Severity</h2>

            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={injuryData}>
                <XAxis dataKey="type" stroke="#9CA3AF" />

                <YAxis stroke="#9CA3AF" />

                <Tooltip />

                <Bar dataKey="cases" fill="#3B82F6" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* PIE CHART */}

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 h-[350px]">
            <h2 className="text-2xl font-bold mb-6">Vehicle Comparison</h2>

            <ResponsiveContainer width="100%" height="85%">
              <PieChart>
                <Pie
                  data={vehicleData}
                  innerRadius={70}
                  outerRadius={110}
                  dataKey="value"
                >
                  {vehicleData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AGE GROUP ANALYSIS */}

        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 mt-10 h-[400px]">
          <h2 className="text-3xl font-bold mb-8">Age Group Risk Analysis</h2>

          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={ageData}>
              <XAxis dataKey="group" stroke="#9CA3AF" />

              <YAxis stroke="#9CA3AF" />

              <Tooltip />

              <Bar dataKey="value" fill="#22C55E" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-14 flex justify-center">
          <Link href="/deep-insights">
            <button className="bg-blue-500 hover:bg-blue-600 transition px-8 py-4 rounded-2xl text-lg font-semibold">
              Deep Insights
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
