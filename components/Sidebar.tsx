"use client";

import { useState } from "react";

import Link from "next/link";

import {
  Home,
  BarChart3,
  AlertTriangle,
  Map,
  Car,
  Brain,
  ShieldAlert,
  Menu,
  X,
} from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* MOBILE TOPBAR */}

      <div className="md:hidden fixed top-0 left-0 w-full bg-[#111827] border-b border-gray-800 z-50 flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <ShieldAlert className="text-blue-500" />

          <h1 className="text-2xl font-bold text-blue-500">RoadSafe</h1>
        </div>

        <button onClick={() => setOpen(true)}>
          <Menu size={30} />
        </button>
      </div>

      {/* MOBILE SIDEBAR */}

      {open && (
        <div className="fixed inset-0 bg-black/60 z-50 md:hidden">
          <div className="w-[260px] bg-[#111827] h-full p-8">
            <div className="flex justify-between items-center mb-14">
              <h1 className="text-3xl font-bold text-blue-500">Menu</h1>

              <button onClick={() => setOpen(false)}>
                <X size={30} />
              </button>
            </div>

            <div className="space-y-7 text-lg">
              <Link
                href="/"
                className="flex items-center gap-4 hover:text-blue-400 transition"
              >
                <Home />
                Home
              </Link>

              <Link
                href="/dashboard"
                className="flex items-center gap-4 hover:text-blue-400 transition"
              >
                <BarChart3 />
                Dashboard
              </Link>

              <Link
                href="/mission"
                className="flex items-center gap-4 hover:text-blue-400 transition"
              >
                <AlertTriangle />
                Mission
              </Link>

              <div className="flex items-center gap-4 text-gray-400">
                <Map />
                Heatmap
              </div>

              <Link
                href="/injury-analysis"
                className="flex items-center gap-4 hover:text-blue-400 transition"
              >
                <AlertTriangle />
                Injury Analysis
              </Link>

              <Link
                href="/deep-insights"
                className="flex items-center gap-4 hover:text-blue-400 transition"
              >
                <Car />
                Deep Insights
              </Link>

              <Link
                href="/fact-discovery"
                className="flex items-center gap-4 hover:text-blue-400 transition"
              >
                <Brain />
                Fact Discovery
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* DESKTOP SIDEBAR */}

      <aside className="w-[260px] bg-[#111827] border-r border-gray-800 p-8 hidden md:block min-h-screen">
        <div className="flex items-center gap-3 mb-14">
          <ShieldAlert className="text-blue-500" size={34} />

          <h1 className="text-3xl font-bold text-blue-500">RoadSafe</h1>
        </div>

        <div className="space-y-7 text-lg">
          <Link
            href="/"
            className="flex items-center gap-4 hover:text-blue-400 transition"
          >
            <Home />
            Home
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center gap-4 hover:text-blue-400 transition"
          >
            <BarChart3 />
            Dashboard
          </Link>

          <Link
            href="/mission"
            className="flex items-center gap-4 hover:text-blue-400 transition"
          >
            <AlertTriangle />
            Mission
          </Link>
          {/* 
         / <div className="flex items-center gap-4 text-gray-400">
            <Map />
            Heatmap
          </div> */}

          <Link
            href="/injury-analysis"
            className="flex items-center gap-4 hover:text-blue-400 transition"
          >
            <AlertTriangle />
            Injury Analysis
          </Link>

          <Link
            href="/deep-insights"
            className="flex items-center gap-4 hover:text-blue-400 transition"
          >
            <Car />
            Deep Insights
          </Link>

          <Link
            href="/fact-discovery"
            className="flex items-center gap-4 hover:text-blue-400 transition"
          >
            <Brain />
            Fact Discovery
          </Link>
        </div>
      </aside>
    </>
  );
}
