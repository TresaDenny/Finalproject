
import React from "react";
import { Table } from "antd";

const FleetConditionTable: React.FC = () => {
  const dataSource = [
    {
      key: '1',
      busId: 'KL-22 H 3219',
      condition: 'Good',
      lastService: '2025-10-01',
      nextService: '2025-11-01',
    },
    {
      key: '2',
      busId: 'KL-22 K 9031',
      condition: 'Needs Maintenance',
      lastService: '2025-09-15',
      nextService: '2025-10-15',
    },
    {
      key: '3',
      busId: 'KL-22 E 9045',
      condition: 'Good',
      lastService: '2025-10-05',
      nextService: '2025-11-05',
    },
    {
      key: '4',
      busId: 'KL-22 C 2198',
      condition: 'Under Repair',
      lastService: '2025-08-20',
      nextService: 'N/A',
    },
  ];

  const columns = [
    {
      title: 'Bus No',
      dataIndex: 'busId',
      key: 'busId',
    },
    {
      title: 'Condition',
      dataIndex: 'condition',
      key: 'condition',
    },
    {
      title: 'Last Service Date',
      dataIndex: 'lastService',
      key: 'lastService',
    },
    {
      title: 'Next Service Date',
      dataIndex: 'nextService',
      key: 'nextService',
    },
  ];

  // Render only the table; Dashboard provides the card/heading wrapper
  return <Table dataSource={dataSource} columns={columns} pagination={false} />;
};

export default FleetConditionTable;
