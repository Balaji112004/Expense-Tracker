import React, { useEffect, useState } from "react";
import {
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
import { useUser } from "./context/UserContext.jsx";

const COLORS = [
  "#6366f1",
  "#22c55e",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
  "#8b5cf6",
];

function Dashboard() {
  const { user } = useUser();
  const [data, setData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("2025");
  const [Year, setYear] = useState("2025");
  const token = localStorage.getItem("token");

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const fetchMonthlyData = async () => {
    try {
      const results = [];
      for (let month = 1; month <= 12; month++) {
        const res = await fetch(
          `http://localhost:8080/api/monthly/total?month=${monthNames[month - 1]}&year=${selectedYear}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          },
        );

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const resData = await res.json();

        results.push({
          month: monthNames[month - 1],
          expense: resData.totalAmount || 0,
        });
      }
      setData(results);
    } catch (error) {
      console.error("Error fetching monthly data:", error);
    }
  };

  const fetchCategoryData = async () => {
    if (!selectedMonth || !Year) return;

    try {
      const res = await fetch(
        `http://localhost:8080/api/category/summary?month=${selectedMonth}&year=${Year}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );

      const resData = await res.json();

      if (!resData || resData.length === 0) {
        setCategoryData([]); // reset to empty
        return;
      }

      const formatted = resData.map((item) => ({
        category: item.category,
        expense: item.totalAmount,
      }));

      setCategoryData(formatted);
    } catch (error) {
      console.error("Error fetching category data:", error);
    }
  };

  useEffect(() => {
    if (!user) return;
    fetchMonthlyData();
  }, [user, selectedYear]);

  // Calculate quick stats
  const totalExpense = data.reduce((sum, item) => sum + item.expense, 0);
  const topCategory = categoryData.length
    ? categoryData.reduce((max, c) => (c.expense > max.expense ? c : max))
        .category
    : "—";

   if (!token || !user)  {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <h2 className="text-2xl font-bold text-gray-700">
          Please log in first
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screenbg-gray-500 pl-3 lg:p-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex w-full items-center justify-between">
        <div className="flex w-full justify-between">
          <div className="text-2xl lg:text-4xl font-extrabold text-gray-800 tracking-tight basis-3xs">
            <p>Dashboard Overview</p>
          </div>
          <div className="text-lg lg:text-xl text-gray-600 mt-2 font-bold">
            <p>
              Welcome back,{" "}
              <span className="text-indigo-600 font-bold">
                {user?.username || "User"}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white/70 backdrop-blur-lg p-5 rounded-2xl shadow-md hover:shadow-xl transition">
          <h3 className="text-sm text-gray-500">Total Expense (Year)</h3>
          <p className="lg:text-2xl text-lg font-bold text-indigo-700 mt-1">
            ₹{totalExpense}
          </p>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-5 rounded-2xl shadow-md hover:shadow-xl transition">
          <h3 className="text-sm text-gray-500">Top Category</h3>
          <p className="lg:text-2xl text-lg font-bold text-indigo-700 mt-1">
            {topCategory}
          </p>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-5 rounded-2xl shadow-md hover:shadow-xl transition">
          <h3 className="text-sm text-gray-500">Active Year</h3>
          <p className="lg:text-2xl text-lg font-bold text-blue-600 mt-1">
            {selectedYear}
          </p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid h-[70vh] w-[110%] lg:w-[100%] grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Category Chart */}
        <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300">
          <h2 className="text-xl font-extrabold text-gray-800 mb-7 tracking-tight">
            Monthly Expense Trend
          </h2>

          {/* Filters */}
          <div className="flex items-end gap-4 mb-[40px]">
            <div>
              <label className="block text-sm font-semibold mb-1">Month</label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-25 lg:w-27 px-2 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              >
                <option value="">Select Month</option>
                {monthNames.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">Year</label>
              <input
                type="number"
                value={Year}
                onChange={(e) => setYear(e.target.value)}
                className="w-20 lg:w-24 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <button
              onClick={fetchCategoryData}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-all shadow"
            >
              <i className="bx bx-search text-xl"></i>
            </button>
          </div>

          <ResponsiveContainer width="100%" height={350}>
            {categoryData.length === 0 ? (
              <div className="flex items-center  h-full">
                <p className="text-gray-500 text-lg font-semibold whitespace-nowrap  ml-15 lg:ml-18">
                  No expenses found
                </p>
              </div>
            ) : (
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="expense"
                  nameKey="category"
                  outerRadius={100}
                  label
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Monthly Chart */}
        <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-md grid col-span-2 hover:shadow-xl transition-all duration-300">
          <div>
            <h2 className="text-xl font-extrabold text-gray-800 mb-8 tracking-tight">
              Yearly Expense Trend
            </h2>
            {/* <div    className=""> */}
            <label className="text-sm font-semibold mb-3 mr-5">Year</label>
            <input
              type="number"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-24 px-3 py-2  border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none mb-4"
            />
            {/* </div> */}
          </div>
          <ResponsiveContainer
            width="100%"
            className="ml-[-40px] lg:ml-0"
            height={320}
          >
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="expense" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
