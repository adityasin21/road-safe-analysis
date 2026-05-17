"use client";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
} from "recharts";

const trendData = [
  { month: "Jan", accidents: 420, injuries: 180 },
  { month: "Feb", accidents: 390, injuries: 160 },
  { month: "Mar", accidents: 510, injuries: 240 },
  { month: "Apr", accidents: 480, injuries: 210 },
  { month: "May", accidents: 610, injuries: 300 },
  { month: "Jun", accidents: 580, injuries: 270 },
];

const riskData = [
  { time: "6PM", risk: 40 },
  { time: "7PM", risk: 55 },
  { time: "8PM", risk: 80 },
  { time: "9PM", risk: 72 },
  { time: "10PM", risk: 65 },
];

export default function DeepInsightsPage() {
  return (
    <main className="bg-[#0B1220] text-white min-h-screen flex">
      <Sidebar />

      <section className="flex-1 p-6 md:p-10 pt-24 md:pt-10">
        {/* HEADER */}

        <div>
          <h1 className="text-5xl font-bold">Deep Insights</h1>

          <p className="text-gray-400 text-xl mt-4">
            Discover hidden accident patterns and advanced risk analytics.
          </p>
        </div>

        {/* AI INSIGHT CARDS */}

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="glow-card glow-card-red bg-[#111827] border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-red-400">Risk Alert</h2>

            <p className="text-gray-400 mt-5 leading-8 text-lg">
              Rainy night conditions show 2x higher fatality probability.
            </p>
          </div>

          <div className="glow-card bg-[#111827] border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-blue-400">AI Discovery</h2>

            <p className="text-gray-400 mt-5 leading-8 text-lg">
              Urban intersections experience the highest evening crash density.
            </p>
          </div>

          <div className="glow-card glow-card-green bg-[#111827] border border-gray-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold text-green-400">
              Recommendation
            </h2>

            <p className="text-gray-400 mt-5 leading-8 text-lg">
              Increased lighting and reduced speed limits can lower risk.
            </p>
          </div>
        </div>

        {/* CHARTS */}

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* COMBINED TRENDS */}

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 h-[350px]">
            <h2 className="text-2xl font-bold mb-6">
              Accident vs Injury Trends
            </h2>

            <ResponsiveContainer width="100%" height="85%">
              <LineChart data={trendData}>
                <XAxis dataKey="month" stroke="#9CA3AF" />

                <YAxis stroke="#9CA3AF" />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="accidents"
                  stroke="#3B82F6"
                  strokeWidth={4}
                />

                <Line
                  type="monotone"
                  dataKey="injuries"
                  stroke="#EF4444"
                  strokeWidth={4}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* RISK PREDICTION */}

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 h-[350px]">
            <h2 className="text-2xl font-bold mb-6">Evening Risk Prediction</h2>

            <ResponsiveContainer width="100%" height="85%">
              <AreaChart data={riskData}>
                <XAxis dataKey="time" stroke="#9CA3AF" />

                <YAxis stroke="#9CA3AF" />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="risk"
                  stroke="#FACC15"
                  fill="#FACC15"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* SMART INSIGHTS */}

        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 mt-10">
          <h2 className="text-4xl font-bold mb-8">Smart Recommendations</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#1F2937] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-blue-400">
                Dangerous Timings
              </h3>

              <p className="text-gray-400 mt-4 leading-8">
                Peak crash probability occurs between 7 PM and 9 PM.
              </p>
            </div>

            <div className="bg-[#1F2937] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-red-400">
                Hotspot Conditions
              </h3>

              <p className="text-gray-400 mt-4 leading-8">
                Rain + low visibility creates the highest crash severity.
              </p>
            </div>

            <div className="bg-[#1F2937] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-green-400">Safer Roads</h3>

              <p className="text-gray-400 mt-4 leading-8">
                Daylight highways show reduced fatality percentages.
              </p>
            </div>

            <div className="bg-[#1F2937] rounded-2xl p-6">
              <h3 className="text-2xl font-bold text-yellow-400">
                Prevention Strategy
              </h3>

              <p className="text-gray-400 mt-4 leading-8">
                Driver awareness campaigns can reduce risky nighttime behavior.
              </p>
            </div>
            <div className="mt-14 flex justify-center">
              <Link href="/fact-discovery">
                <button className="bg-blue-500 hover:bg-blue-600 transition px-8 py-4 rounded-2xl text-lg font-semibold">
                  Discover Human Factors
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
