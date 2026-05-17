import Link from "next/link";

export default function MissionPage() {
  return (
    <main className="bg-[#0B1220] text-white min-h-screen">
      {/* HERO SECTION */}

      <section className="px-10 py-24 text-center">
        <h1 className="text-7xl font-bold">Our Mission</h1>

        <p className="text-gray-400 text-2xl mt-10 max-w-4xl mx-auto leading-10">
          We aim to transform road accident data into meaningful visual insights
          that help people, researchers, and authorities understand traffic
          risks.
        </p>
      </section>

      {/* OBJECTIVES */}

      <section className="px-10 py-20">
        <h2 className="text-5xl font-bold mb-14 text-center">
          Project Objectives
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-blue-400 mb-6">
              Analyze Data
            </h3>

            <p className="text-gray-400 text-lg leading-8">
              Study road accident patterns and identify dangerous driving
              conditions.
            </p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-red-400 mb-6">
              Visual Insights
            </h3>

            <p className="text-gray-400 text-lg leading-8">
              Convert complex datasets into charts, graphs, and interactive
              dashboards.
            </p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8 hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold text-yellow-400 mb-6">
              Improve Safety
            </h3>

            <p className="text-gray-400 text-lg leading-8">
              Raise awareness about risky roads and accident-prone regions.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}

      <section className="px-10 py-20">
        <h2 className="text-5xl font-bold mb-14 text-center">
          Platform Features
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-10 hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold mb-6">Interactive Analytics</h3>

            <p className="text-gray-400 text-lg leading-8">
              Dynamic charts and data visualizations to understand traffic
              trends easily.
            </p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-10 hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold mb-6">Heatmap Visualization</h3>

            <p className="text-gray-400 text-lg leading-8">
              Identify accident hotspots across regions using animated visual
              maps.
            </p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-10 hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold mb-6">Risk Analysis</h3>

            <p className="text-gray-400 text-lg leading-8">
              Discover patterns related to weather, timing, and traffic density.
            </p>
          </div>

          <div className="bg-[#111827] border border-gray-800 rounded-3xl p-10 hover:scale-105 transition duration-300">
            <h3 className="text-3xl font-bold mb-6">Modern Dashboard</h3>

            <p className="text-gray-400 text-lg leading-8">
              Responsive UI built using modern frontend technologies.
            </p>
          </div>
        </div>
      </section>

      {/* IMPACT SECTION */}

      <section className="px-10 py-20">
        <div className="bg-blue-600 rounded-3xl p-20 text-center">
          <h2 className="text-6xl font-bold">
            Making Roads Safer Through Data
          </h2>

          <p className="text-2xl text-blue-100 mt-10 leading-10 max-w-4xl mx-auto">
            Our platform helps users understand accident trends and encourages
            smarter road safety awareness using real-world analytics.
          </p>
        </div>
      </section>

      {/* CTA */}

      <section className="px-10 py-20 text-center">
        <h2 className="text-5xl font-bold">Explore the Analytics Dashboard</h2>

        <p className="text-gray-400 text-xl mt-6">
          Start discovering insights from accident data.
        </p>

        <Link href="/">
          <button className="mt-10 bg-blue-500 hover:bg-blue-600 transition px-10 py-5 rounded-2xl text-xl font-semibold">
            Back To Home
          </button>
        </Link>
      </section>

      {/* FOOTER */}

      <footer className="border-t border-gray-800 px-10 py-8 text-center text-gray-500">
        RoadSafe Analytics © 2026
      </footer>
    </main>
  );
}
