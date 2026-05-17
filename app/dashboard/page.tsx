import Sidebar from "@/components/Sidebar";
import StatsCards from "@/components/StatsCards";
import ChartsSection from "@/components/ChartsSection";
import HeatmapSection from "@/components/HeatmapSection";
import AccidentTable from "@/components/AccidentTable";
import RealDataTable from "@/components/RealDataTable";
import InsightsCards from "@/components/InsightsCards";
import AnalyticsSummary from "@/components/AnalyticsSummary";
import Link from "next/link";
export default function DashboardPage() {
  return (
    <main className="bg-[#0B1220] text-white min-h-screen flex">
      <Sidebar />

      <section className="flex-1 p-6 md:p-10 pt-24 md:pt-10">
        <h1 className="text-5xl font-bold">Analytics Dashboard</h1>

        <p className="text-gray-400 text-xl mt-4">
          Monitor accident trends and discover safety insights.
        </p>

        <StatsCards />

        <ChartsSection />

        <HeatmapSection />

        <RealDataTable />
        <InsightsCards />
        <AnalyticsSummary />
        <div className="mt-14 flex justify-center">
          <Link href="/injury-analysis">
            <button className="bg-blue-500 hover:bg-blue-600 transition px-8 py-4 rounded-2xl text-lg font-semibold">
              View Injury Analysis
            </button>
          </Link>
        </div>
      </section>
    </main>
  );
}
