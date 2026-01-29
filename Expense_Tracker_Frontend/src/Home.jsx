import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", expense: 3000 },
  { month: "Feb", expense: 2500 },
  { month: "Mar", expense: 4000 },
  { month: "Apr", expense: 3500 },
  { month: "May", expense: 4200 },
  { month: "Jun", expense: 2000 },
  {month:"Jul",expense:3000},
];

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4", "#8b5cf6"];

export default function ChartsDemo() {
  return (
    <div className="p-8 space-y-10">
      <h1 className="text-2xl font-bold">React Graph Examples</h1>

      {/* 📈 Line Chart */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h2 className="text-lg mb-3 font-semibold">Monthly Expense (Line Chart)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="expense" stroke="#6366f1" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* 📊 Bar Chart */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h2 className="text-lg mb-3 font-semibold">Monthly Expense (Bar Chart)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="expense" fill="#22c55e" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🥧 Pie Chart */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <h2 className="text-lg mb-3 font-semibold">Category-wise Spending (Pie Chart)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              dataKey="expense"
              nameKey="month"
              outerRadius={100}
              fill="#8884d8"
              label
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
