"use client";

import { useEffect, useState } from "react";
import Papa from "papaparse";

type Accident = {
  road: string;
  condition: string;
  severity: string;
  time: string;
  vehicles: string;
};

export default function RealDataTable() {
  const [data, setData] = useState<Accident[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetch("/accidents.csv")
      .then((response) => response.text())
      .then((csvText) => {
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,

          complete: (results) => {
            setData(results.data as Accident[]);
          },
        });
      });
  }, []);

  const filteredData = data.filter((item) => {
    const matchesSearch = item.road
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter = filter === "All" ? true : item.condition === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-3xl mt-10 p-8 overflow-x-auto">
      {/* TOP BAR */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <h2 className="text-3xl font-bold">Real Accident Dataset</h2>

        <div className="flex gap-4">
          {/* SEARCH */}

          <input
            type="text"
            placeholder="Search roads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-[#1F2937] border border-gray-700 px-5 py-3 rounded-2xl outline-none"
          />

          {/* FILTER */}

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-[#1F2937] border border-gray-700 px-5 py-3 rounded-2xl outline-none"
          >
            <option>All</option>

            <option>Rain</option>

            <option>Fog</option>

            <option>Night</option>

            <option>Clear</option>
          </select>
        </div>
      </div>

      {/* TABLE */}

      <table className="w-full min-w-[700px]">
        <thead>
          <tr className="border-b border-gray-700 text-left text-gray-400">
            <th className="pb-4">Road</th>

            <th className="pb-4">Condition</th>

            <th className="pb-4">Severity</th>

            <th className="pb-4">Time</th>

            <th className="pb-4">Vehicles</th>
          </tr>
        </thead>

        <tbody className="text-gray-300">
          {filteredData.map((item, index) => (
            <tr
              key={index}
              className="border-b border-gray-800 hover:bg-[#1F2937] transition"
            >
              <td className="py-5">{item.road}</td>

              <td>{item.condition}</td>

              <td
                className={
                  item.severity === "High"
                    ? "text-red-400"
                    : item.severity === "Medium"
                      ? "text-yellow-400"
                      : "text-green-400"
                }
              >
                {item.severity}
              </td>

              <td>{item.time}</td>

              <td>{item.vehicles}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
