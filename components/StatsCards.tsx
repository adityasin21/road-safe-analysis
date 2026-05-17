export default function StatsCards() {
  return (
    <div className="grid md:grid-cols-4 gap-6 mt-14">
      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8">
        <h3 className="text-gray-400">Total Accidents</h3>

        <p className="text-5xl font-bold text-blue-500 mt-4">45,231</p>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8">
        <h3 className="text-gray-400">Fatal Crashes</h3>

        <p className="text-5xl font-bold text-red-500 mt-4">238</p>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8">
        <h3 className="text-gray-400">Rain Related</h3>

        <p className="text-5xl font-bold text-yellow-400 mt-4">34%</p>
      </div>

      <div className="bg-[#111827] border border-gray-800 rounded-3xl p-8">
        <h3 className="text-gray-400">High Risk Time</h3>

        <p className="text-4xl font-bold text-green-400 mt-4">6PM - 9PM</p>
      </div>
    </div>
  );
}
