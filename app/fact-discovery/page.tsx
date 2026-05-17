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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
} from "recharts";

const riskRanking = [
  { category: "Young Drivers", risk: 85 },
  { category: "Night Driving", risk: 92 },
  { category: "Speeding", risk: 78 },
  { category: "Rain Conditions", risk: 64 },
];

const behaviorData = [
  { subject: "Speeding", A: 120 },
  { subject: "Distraction", A: 98 },
  { subject: "Fatigue", A: 86 },
  { subject: "Alcohol", A: 99 },
  { subject: "Weather", A: 65 },
];

export default function FactDiscoveryPage() {
  return (
    <main className="bg-[#0B1220] text-white min-h-screen flex">
      <Sidebar />

      <section className="flex-1 p-6 md:p-10 pt-24 md:pt-10">
        {/* HEADER */}

        <div>
          <h1 className="text-5xl font-bold">Fact Discovery</h1>

          <p className="text-gray-400 text-xl mt-4">
            Explore driver behavior patterns and high-risk accident factors.
          </p>
        </div>

        {/* DISCOVERY CARDS */}

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="glow-card glow-card-red bg-[#111827] border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-red-400">
              Dangerous Age Group
            </h2>

            <p className="text-gray-400 mt-5 text-lg leading-8">
              Drivers aged 18–25 show the highest crash involvement.
            </p>
          </div>

          <div className="glow-card bg-[#111827] border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-blue-400">Hospital Trend</h2>

            <p className="text-gray-400 mt-5 text-lg leading-8">
              Severe injuries often require extended hospitalization.
            </p>
          </div>

          <div className="glow-card glow-card-yellow bg-[#111827] border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-yellow-400">
              High Risk Behavior
            </h2>

            <p className="text-gray-400 mt-5 text-lg leading-8">
              Speeding combined with night driving greatly increases fatality
              risk.
            </p>
          </div>
        </div>

        {/* CHARTS */}

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* RISK RANKING */}

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 h-[400px]">
            <h2 className="text-3xl font-bold mb-6">Injury Risk Rankings</h2>

            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={riskRanking}>
                <XAxis dataKey="category" stroke="#9CA3AF" />

                <YAxis stroke="#9CA3AF" />

                <Tooltip />

                <Bar dataKey="risk" fill="#EF4444" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* RADAR CHART */}

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 h-[400px]">
            <h2 className="text-3xl font-bold mb-6">
              Driver Behavior Analysis
            </h2>

            <ResponsiveContainer width="100%" height="85%">
              <RadarChart outerRadius={120} data={behaviorData}>
                <PolarGrid />

                <PolarAngleAxis dataKey="subject" />

                <Radar
                  name="Risk"
                  dataKey="A"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.5}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* FINAL DISCOVERIES */}

        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 mt-10">
          <h2 className="text-4xl font-bold mb-8">
            Key Human Factor Discoveries
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#1F2937] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-red-400">
                Young Driver Risk
              </h3>

              <p className="text-gray-400 mt-4 leading-8">
                Younger drivers show greater involvement in high-speed
                collisions.
              </p>
            </div>

            <div className="bg-[#1F2937] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-blue-400">
                Nighttime Fatalities
              </h3>

              <p className="text-gray-400 mt-4 leading-8">
                Low visibility and fatigue increase late-night crash severity.
              </p>
            </div>

            <div className="bg-[#1F2937] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-green-400">
                Safer Driving Recommendations
              </h3>

              <p className="text-gray-400 mt-4 leading-8">
                Awareness campaigns and stricter speed control can reduce
                fatalities.
              </p>
            </div>

            <div className="bg-[#1F2937] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-yellow-400">
                Risk Combination
              </h3>

              <p className="text-gray-400 mt-4 leading-8">
                Speeding + rain + nighttime creates the highest danger scenario.
              </p>
            </div>
          </div>
        </div>

        {/* FINAL BUTTON */}

        <div className="mt-14 flex justify-center">
          <Link href="/">
            <button className="bg-blue-500 hover:bg-blue-600 transition px-8 py-4 rounded-2xl text-lg font-semibold">
              Back To Landing Page
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
