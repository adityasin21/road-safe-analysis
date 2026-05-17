export default function HeatmapSection() {
  return (
    <section className="mt-10">
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold">Accident Hotspot Heatmap</h2>

            <p className="text-gray-400 mt-3 text-lg">
              High-risk accident zones across Victoria.
            </p>
          </div>

          <div className="flex gap-3">
            <div className="w-5 h-5 rounded-full bg-yellow-400"></div>

            <div className="w-5 h-5 rounded-full bg-orange-500"></div>

            <div className="w-5 h-5 rounded-full bg-red-500"></div>
          </div>
        </div>

        {/* MAP AREA */}

        <div className="relative bg-[#0B1220] border border-gray-700 rounded-3xl h-[450px] overflow-hidden">
          {/* GRID */}

          <div className="absolute inset-0 grid grid-cols-12 grid-rows-8 opacity-20">
            {Array.from({ length: 96 }).map((_, index) => (
              <div key={index} className="border border-gray-700" />
            ))}
          </div>

          {/* HOTSPOTS */}

          <div className="absolute top-[20%] left-[30%] w-28 h-28 bg-red-500/40 blur-3xl rounded-full"></div>

          <div className="absolute top-[45%] left-[60%] w-24 h-24 bg-orange-500/40 blur-3xl rounded-full"></div>

          <div className="absolute top-[60%] left-[20%] w-20 h-20 bg-yellow-400/40 blur-3xl rounded-full"></div>

          <div className="absolute top-[25%] left-[70%] w-32 h-32 bg-red-500/30 blur-3xl rounded-full"></div>

          {/* LOCATION POINTS */}

          <div className="absolute top-[22%] left-[32%]">
            <div className="w-4 h-4 bg-red-500 rounded-full animate-ping absolute"></div>

            <div className="w-4 h-4 bg-red-500 rounded-full relative"></div>
          </div>

          <div className="absolute top-[48%] left-[62%]">
            <div className="w-4 h-4 bg-orange-500 rounded-full animate-ping absolute"></div>

            <div className="w-4 h-4 bg-orange-500 rounded-full relative"></div>
          </div>

          <div className="absolute top-[62%] left-[22%]">
            <div className="w-4 h-4 bg-yellow-400 rounded-full animate-ping absolute"></div>

            <div className="w-4 h-4 bg-yellow-400 rounded-full relative"></div>
          </div>

          {/* LABELS */}

          <div className="absolute top-[18%] left-[35%] text-sm text-red-400 font-semibold">
            Melbourne CBD
          </div>

          <div className="absolute top-[43%] left-[64%] text-sm text-orange-400 font-semibold">
            Highway Junction
          </div>

          <div className="absolute top-[66%] left-[24%] text-sm text-yellow-300 font-semibold">
            Rural Zone
          </div>
        </div>
      </div>
    </section>
  );
}
