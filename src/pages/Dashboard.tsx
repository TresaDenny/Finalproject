import React from "react";
import AdminLayout from "../layouts/AdminLayout";
import KPIcard from "../components/KPIcard";
import PassengerFlowChart from "../charts/PassengerFlowChart";
import UpcomingScheduleTable from "../tables/UpcomingScheduleTable";
import FleetConditionTable from "../tables/FleetConditionTable";
import RouteDemandChart from "../charts/RouteDemandChart";

const Dashboard: React.FC = () => {
  return (
    <AdminLayout>
      <div className="space-y-6 bg-gray-50 text-black min-h-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <KPIcard title="Active Buses Today" value={45} tone="good" />
          <KPIcard title="Passengers Served" value={"5,230"} tone="good" />
          <KPIcard title="On-Time Performance" value={"88%"} tone="neutral" />
          <KPIcard title="Delays / Breakdowns" value={2} tone="bad" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-md p-4 shadow text-black">
            <h3 className="font-semibold mb-3 text-black">Passenger Flow</h3>
            <PassengerFlowChart />
          </div>

          <div className="bg-white rounded-md p-4 shadow text-black">
            <h3 className="font-semibold mb-3 text-black">Route Demand</h3>
            <RouteDemandChart />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-md p-4 shadow text-black">
            <h3 className="font-semibold mb-3 text-black">Upcoming Schedule</h3>
            <UpcomingScheduleTable />
          </div>

          <div className="bg-white rounded-md p-4 shadow text-black">
            <h3 className="font-semibold mb-3 text-black">Fleet Condition</h3>
            <FleetConditionTable />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;