import React from "react";
import { Table } from "antd";

const UpcomingScheduleTable = () => {
  const columns = [
    {
      title: "Bus (Number · Type)",
      dataIndex: "busNumber",
      key: "busNumber",
      render: (_: any, record: any) => `${record.busNumber} — ${record.busType}`,
    },
    {
      title: "Route",
      dataIndex: "route",
      key: "route",
    },
    {
      title: "Departure Time",
      dataIndex: "departureTime",
      key: "departureTime",
    },
    {
      title: "Arrival Time",
      dataIndex: "arrivalTime",
      key: "arrivalTime",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
  ];

  const data = [
    {
      key: "1",
      busNumber: "KL-22 B 7734",
      busType: "Fast Passenger",
      route: "EKM",
      departureTime: "08:00 AM",
      arrivalTime: "09:00 AM",
      status: "On Time",
    },
    {
      key: "2",
      busNumber: "KL-22 D 6327",
      busType: "Swift Express",
      route: "KTM",
      departureTime: "09:30 AM",
      arrivalTime: "10:30 AM",
      status: "Delayed",
    },
    {
      key: "3",
      busNumber: "KL-22 E 9045",
      busType: "Limited Stop",
      route: "TVM",
      departureTime: "11:00 AM",
      arrivalTime: "12:00 PM",
      status: "On Time",
    },
    {
      key: "4",
      busNumber: "KL-22 F 1873",
      busType: "Town Service",
      route: "KPY",
      departureTime: "01:00 PM",
      arrivalTime: "02:00 PM",
      status: "On Time",
    },
    {
      key: "5",
      busNumber: "KL-22 G 5562",
      busType: "Ordinary",
      route: "PTA",
      departureTime: "03:00 PM",
      arrivalTime: "04:00 PM",
      status: "On Time",
    },
  ];

  return <Table columns={columns} dataSource={data} pagination={false} />;
};

export default UpcomingScheduleTable;