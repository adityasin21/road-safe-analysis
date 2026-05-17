"use client";

import { ShieldAlert } from "lucide-react";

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

const lineData = [
  { month: "Jan", accidents: 400 },
  { month: "Feb", accidents: 300 },
  { month: "Mar", accidents: 500 },
  { month: "Apr", accidents: 450 },
  { month: "May", accidents: 600 },
  { month: "Jun", accidents: 550 },
];

const pieData = [
  { name: "Rain", value: 34 },
  { name: "Fog", value: 20 },
  { name: "Night", value: 46 },
];

const COLORS = ["#3B82F6", "#EF4444", "#FACC15"];

export default function Home() {
  return (
    <main className="bg-[#0B1220] text-white min-h-screen">
      {/* NAVBAR */}

      <nav className="flex items-center justify-between px-10 py-6 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <ShieldAlert size={36} className="text-blue-500" />

          <h1 className="text-3xl font-bold text-blue-500">
            RoadSafe Analytics
          </h1>
        </div>

        <ul className="flex gap-8 text-lg text-gray-300">
          <li className="hover:text-blue-400 transition cursor-pointer">
            Home
          </li>

          <li className="hover:text-blue-400 transition cursor-pointer">
            Analytics
          </li>

          <li className="hover:text-blue-400 transition cursor-pointer">
            Insights
          </li>

          <a
            href="/mission"
            className="hover:text-blue-400 transition cursor-pointer"
          >
            About
          </a>
        </ul>
      </nav>

      {/* HERO SECTION */}

      <section className="grid md:grid-cols-2 gap-12 items-center px-10 py-24">
        {/* LEFT SIDE */}

        <div>
          <h1 className="text-7xl font-bold leading-tight">
            Understanding Road Incidents Across Victoria
          </h1>

          <p className="text-gray-400 text-xl mt-8 leading-9">
            Explore accident trends, identify dangerous road conditions, and
            discover insights that improve public safety awareness.
          </p>

          <div className="flex gap-4 mt-10">
            <a href="/dashboard">
              <button className="bg-blue-500 hover:bg-blue-600 transition px-8 py-4 rounded-2xl text-lg font-semibold">
                Explore Analytics
              </button>
            </a>
            <a href="/mission">
              <button className="border border-gray-600 hover:border-blue-500 transition px-8 py-4 rounded-2xl text-lg">
                Learn More
              </button>
            </a>
          </div>
        </div>

        {/* RIGHT SIDE DASHBOARD */}

        <div className="bg-[#111827] border border-gray-800 rounded-3xl p-6 hover:scale-105 transition duration-300">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-500/20 rounded-2xl h-32 p-4 flex flex-col justify-between">
              <p className="text-gray-300">Total Incidents</p>

              <h2 className="text-3xl font-bold text-blue-400">45K+</h2>
            </div>

            <div className="bg-red-500/20 rounded-2xl h-32 p-4 flex flex-col justify-between">
              <p className="text-gray-300">Fatal Cases</p>

              <h2 className="text-3xl font-bold text-red-400">238</h2>
            </div>

            <div className="bg-yellow-500/20 rounded-2xl h-32 p-4 flex flex-col justify-between">
              <p className="text-gray-300">Rain Related</p>

              <h2 className="text-3xl font-bold text-yellow-300">34%</h2>
            </div>

            <div className="bg-green-500/20 rounded-2xl h-32 p-4 flex flex-col justify-between">
              <p className="text-gray-300">Safe Zones</p>

              <h2 className="text-3xl font-bold text-green-400">120+</h2>
            </div>

            <div className="col-span-2 bg-gray-800 rounded-2xl h-40 p-6">
              <div className="flex justify-between text-gray-400 mb-4">
                <span>Traffic Activity</span>

                <span>Live</span>
              </div>

              <div className="flex items-end gap-3 h-20">
                <div className="bg-blue-500 w-8 h-10 rounded"></div>

                <div className="bg-blue-500 w-8 h-20 rounded"></div>

                <div className="bg-blue-500 w-8 h-14 rounded"></div>

                <div className="bg-blue-500 w-8 h-24 rounded"></div>

                <div className="bg-blue-500 w-8 h-16 rounded"></div>

                <div className="bg-blue-500 w-8 h-28 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}

      <section className="px-10 py-16">
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-[#111827] border border-gray-800 rounded-3xl hover:scale-105 transition duration-300 p-8">
            <h3 className="text-gray-400 text-lg">Total Accidents</h3>

            <p className="text-5xl font-bold mt-4 text-blue-500">45,231</p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-3xl hover:scale-105 transition duration-300 p-8">
            <h3 className="text-gray-400 text-lg">Fatal Crashes</h3>

            <p className="text-5xl font-bold mt-4 text-red-500">238</p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-3xl hover:scale-105 transition duration-300 p-8">
            <h3 className="text-gray-400 text-lg">Rain Related</h3>

            <p className="text-5xl font-bold mt-4 text-blue-500">34%</p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-3xl hover:scale-105 transition duration-300 p-8">
            <h3 className="text-gray-400 text-lg">Highest Risk Time</h3>

            <p className="text-4xl font-bold mt-4 text-yellow-500">6PM - 9PM</p>
          </div>
        </div>
      </section>

      {/* ANALYTICS SECTION */}

      <section className="px-10 py-20">
        <h2 className="text-5xl font-bold mb-12">
          Accident Analytics Overview
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* LINE CHART */}

          <div className="bg-[#111827] border border-gray-800 rounded-3xl h-[350px] p-6 hover:scale-105 transition duration-300">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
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

          {/* DONUT CHART */}

          <div className="bg-[#111827] border border-gray-800 rounded-3xl h-[350px] p-6 hover:scale-105 transition duration-300">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* HEATMAP */}

        <div className="bg-[#111827] border border-gray-800 rounded-3xl h-[400px] mt-8 hover:scale-105 transition duration-300 overflow-hidden relative">
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop"
            alt="map"
            className="w-full h-full object-cover opacity-40"
          />

          <div className="absolute inset-0 bg-black/40"></div>

          <div className="absolute top-10 left-10 bg-red-500 w-5 h-5 rounded-full animate-ping"></div>

          <div className="absolute top-32 left-64 bg-yellow-400 w-5 h-5 rounded-full animate-ping"></div>

          <div className="absolute bottom-20 right-32 bg-blue-500 w-5 h-5 rounded-full animate-ping"></div>

          <div className="absolute top-20 right-20 bg-red-500 w-5 h-5 rounded-full animate-ping"></div>

          <div className="absolute bottom-10 left-10">
            <h2 className="text-4xl font-bold">Accident Hotspots</h2>

            <p className="text-gray-300 mt-4 text-lg">
              Visualizing dangerous road zones across Victoria.
            </p>
          </div>
        </div>
      </section>

      {/* INSIGHTS SECTION */}

      <section className="px-10 py-20">
        <h2 className="text-5xl font-bold mb-12">Key Safety Insights</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#111827] border border-gray-800 p-8 rounded-3xl hover:scale-105 transition duration-300 text-xl text-gray-300">
            Wet roads increase crash probability.
          </div>

          <div className="bg-[#111827] border border-gray-800 p-8 rounded-3xl hover:scale-105 transition duration-300 text-xl text-gray-300">
            Night driving has higher fatality rates.
          </div>

          <div className="bg-[#111827] border border-gray-800 p-8 rounded-3xl hover:scale-105 transition duration-300 text-xl text-gray-300">
            Urban intersections report more incidents.
          </div>

          <div className="bg-[#111827] border border-gray-800 p-8 rounded-3xl hover:scale-105 transition duration-300 text-xl text-gray-300">
            Young drivers are involved in late-night crashes.
          </div>
        </div>
      </section>

      {/* CTA SECTION */}

      <section className="px-10 py-20">
        <div className="bg-blue-600 rounded-3xl p-20 text-center hover:scale-[1.02] transition duration-300">
          <h2 className="text-6xl font-bold">
            Discover Hidden Patterns in Road Incidents
          </h2>

          <p className="text-2xl mt-8 text-blue-100">
            Explore interactive analytics and improve road safety awareness.
          </p>

          <button className="mt-10 bg-white text-black px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-200 transition">
            Start Exploring
          </button>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-gray-800 px-10 py-8 text-center text-gray-500">
        RoadSafe Analytics © 2026
      </footer>
    </main>
  );
}
