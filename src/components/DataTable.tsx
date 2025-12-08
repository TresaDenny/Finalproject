import React from "react";

const DataTable = () => {
  const data = [
    { id: 1, busNumber: "Bus 101", route: "Route A", status: "On Time", passengers: 30 },
    { id: 2, busNumber: "Bus 102", route: "Route B", status: "Delayed", passengers: 25 },
    { id: 3, busNumber: "Bus 103", route: "Route C", status: "On Time", passengers: 40 },
    { id: 4, busNumber: "Bus 104", route: "Route D", status: "On Time", passengers: 50 },
    { id: 5, busNumber: "Bus 105", route: "Route E", status: "Cancelled", passengers: 0 },
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
            <th className="py-3 px-6 text-left">Bus Number</th>
            <th className="py-3 px-6 text-left">Route</th>
            <th className="py-3 px-6 text-left">Status</th>
            <th className="py-3 px-6 text-left">Passengers</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 text-sm font-light">
          {data.map((item) => (
            <tr key={item.id} className="border-b border-gray-300 hover:bg-gray-100">
              <td className="py-3 px-6">{item.busNumber}</td>
              <td className="py-3 px-6">{item.route}</td>
              <td className="py-3 px-6">{item.status}</td>
              <td className="py-3 px-6">{item.passengers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;