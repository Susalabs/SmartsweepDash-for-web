export default function RobotTable({ data }) {
  return (
    <div className="overflow-x-auto mt-8">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="min-w-full text-sm text-gray-700">
          <thead>
            <tr className="bg-gradient-to-r from-gray-100 to-gray-200 text-left text-gray-600 uppercase text-xs tracking-wider">
              <th className="px-4 py-3">Robot</th>
              <th className="px-4 py-3">Battery</th>
              <th className="px-4 py-3">Last Activity</th>
              <th className="px-4 py-3">Rounds</th>
              <th className="px-4 py-3">Meters</th>
              <th className="px-4 py-3">Completed At</th>
            </tr>
          </thead>
          <tbody>
            {data.map((robot, i) => (
              <tr
                key={i}
                className={`border-t transition-colors duration-200 ${
                  i % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-blue-50`}
              >
                <td className="px-4 py-3 font-semibold text-gray-800">
                  {robot.robot_name}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      robot.batteryLevel >= 75
                        ? "bg-green-100 text-green-700"
                        : robot.batteryLevel >= 40
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {robot.batteryLevel || "N/A"}%
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-600">
                  {robot.lastActivity || "—"}
                </td>
                <td className="px-4 py-3 font-medium text-blue-700">
                  {robot.totalRounds}
                </td>
                <td className="px-4 py-3 font-medium text-green-700">
                  {robot.totalMeters}
                </td>
                <td className="px-4 py-3 text-gray-500 text-sm">
                  {robot.lastCompletedAt || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}