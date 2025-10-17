import RobotTable from "./TableRob";
import RobotCharts from "./RobotCharts";

export default function Dashboard({ data }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
          🤖 IoT Robot Dashboard
        </h1>
        <p className="mt-2 text-gray-500">
          Monitor robot performance, battery health, and activity in real time
        </p>
      </header>

      {/* Charts Section */}
      <section className="mb-10">
        <RobotCharts data={data} />
      </section>

      {/* Table Section */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          📋 Robot Details
        </h2>
        <RobotTable data={data} />
      </section>
    </div>
  );
}