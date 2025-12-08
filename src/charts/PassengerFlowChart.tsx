
import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { time: "8 AM", passengers: 30 },
  { time: "10 AM", passengers: 45 },
  { time: "12 PM", passengers: 60 },
  { time: "2 PM", passengers: 50 },
  { time: "4 PM", passengers: 80 },
  { time: "6 PM", passengers: 70 },
];

const PassengerFlowChart: React.FC = () => (
  <div className="w-full h-64">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="passengers" stroke="#4f46e5" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default PassengerFlowChart;
