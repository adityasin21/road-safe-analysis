export default function AccidentTable() {
  return (
    <div className="bg-[#111827] border border-gray-800 rounded-3xl mt-10 p-8 overflow-x-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Recent Accident Records</h2>
      </div>

      <table className="w-full min-w-[700px]">
        <thead>
          <tr className="border-b border-gray-700 text-left text-gray-400">
            <th className="pb-4">Road</th>

            <th className="pb-4">Condition</th>

            <th className="pb-4">Severity</th>

            <th className="pb-4">Time</th>
          </tr>
        </thead>

        <tbody className="text-gray-300">
          <tr className="border-b border-gray-800">
            <td className="py-5">Western Hwy</td>

            <td>Rain</td>

            <td className="text-red-400">High</td>

            <td>7:30 PM</td>
          </tr>

          <tr className="border-b border-gray-800">
            <td className="py-5">Princes Hwy</td>

            <td>Fog</td>

            <td className="text-yellow-400">Medium</td>

            <td>6:00 AM</td>
          </tr>

          <tr>
            <td className="py-5">M1 Freeway</td>

            <td>Night</td>

            <td className="text-red-400">High</td>

            <td>10:45 PM</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
