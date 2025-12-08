import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { route: "Route A", demand: 120 },
  { route: "Route B", demand: 80 },
  { route: "Route C", demand: 150 },
  { route: "Route D", demand: 90 },
  { route: "Route E", demand: 200 },
];

const RouteDemandChart: React.FC = () => (
  <div className="w-full h-64 flex items-center justify-center">
    {/* wrapper limits width and keeps chart height; adjust max-w-2xl / h-56 as needed */}
    <div className="w-full max-w-2xl h-56">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="route" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="demand" stroke="#4f46e5" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default RouteDemandChart;