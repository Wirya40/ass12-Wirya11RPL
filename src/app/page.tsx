"use client";
import React from "react";
import { Table, Typography } from "antd";

const { Title } = Typography;

const TableBasic: React.FC = () => {
 
  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Class",
      dataIndex: "class",
      key: "class",
    },
    {
      title: "Score",
      dataIndex: "score",
      key: "score",
    },
  ];

  
  const dataSource = [
    { key: "1", name: "John", class: "10A", score: 88 },
    { key: "2", name: "Jonathan", class: "10B", score: 92 },
    { key: "3", name: "Anton", class: "10A", score: 76 },
    { key: "4", name: "Dimas", class: "10C", score: 95 },
    { key: "5", name: "Jojo", class: "10B", score: 81 },
  ];

  return (
    <div style={{ padding: 24 }}>
      <Title level={3}>Student Scores</Title>
      <Table
        columns={columns}
        dataSource={dataSource}
        pagination={false} 
        bordered
      />
    </div>
  );
};

export default TableBasic;
