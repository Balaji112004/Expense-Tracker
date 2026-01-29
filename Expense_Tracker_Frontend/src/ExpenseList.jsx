import React, { useEffect, useState } from "react";

function ExpenseList() {
  const [year, setYear] = useState("");
const [category, setCategory] = useState("");
const [month, setMonth] = useState("");
const [sum, setSum] = useState(0);
  const [expenses, setExpenses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    description: "",
  });
const token = localStorage.getItem("token");
  const [user, setUser] = useState(null);

useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    setUser(JSON.parse(storedUser));
  }
}, []);

  const userId = user?.id;

  //  Fetch all expenses for this user
const fetchExpenses = async () => {
let url = `http://localhost:8080/api/filter?`;

if (year) url += `year=${year}&`;
if (category) url += `category=${category}&`;
if (month) url += `month=${month}`;


  

const res = await fetch(url, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

  console.log("Response:", res);
  const data = await res.json();
   const total = data.reduce((acc, expense) => acc + Number(expense.amount), 0);
    setSum(total);
  console.log(data);
  setExpenses(data);
};


    // useEffect(() => {
    //   if (userId) fetchExpenses();
    // }, [userId]);

useEffect(() => {
  // if (!user || !token) return;
  fetchExpenses();
}, [year, category, month]);


  // Delete expense
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?"))
      return;
    try {
      const res = await fetch(`http://localhost:8080/api/delete/${id}`, {
  method: "DELETE",
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
      if (res.ok) {
        alert("Deleted successfully!");
        fetchExpenses();
      }
    } catch (err) {
      console.error("Error deleting expense:", err);
    }
  };

  //  Start editing
  const handleEdit = (expense) => {
    setEditingId(expense.id);
    setFormData({
      amount: expense.amount,
      category: expense.category,
      description: expense.description,
    });
  };

  //  Update expense
  const handleUpdate = async (id) => {
    try {
      const res = await fetch(`http://localhost:8080/api/update/${id}`, {
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
  body: JSON.stringify(formData),
});

      if (res.ok) {
        alert("Expense updated successfully!");
        setEditingId(null);
        fetchExpenses();
      }
    } catch (err) {
      console.error("Error updating expense:", err);
    }
  };

  return (
    <div className="lg:p-6 ">
     
      <h2 className="text-3xl font-extrabold text-center  mb-15">
        Expense List
      </h2>
{/* Filters Section */}

<div className="grid grid-cols-3 gap-4">
  <div className="mb-6 col-span-2">
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white p-4 rounded-xl shadow-sm ring-1 ring-gray-200">

    {/* Year Filter */}
    <div>
      <label className="block text-md font-semibold text-gray-700 mb-3">
        Year
      </label>
      <select
        value={year}
        onChange={(e) => setYear(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
      >
        <option value="">All Years</option>
        <option value="2026">2026</option>
        <option value="2025">2025</option>
        <option value="2024">2024</option>
        <option value="2023">2023</option>
      </select>
    </div>

    {/* Category Filter */}
    <div>
      <label className="block text-md font-semibold text-gray-700 mb-3">
        Category
      </label>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
      >
        <option value="">All Categories</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Bills">Bills</option>
        <option value="Others">Others</option>
      </select>
    </div>

    {/* Month Filter */}
    <div>
      <label className="block text-md font-semibold text-gray-700 mb-3">
        Month
      </label>
      <select
        value={month}
        onChange={(e) => setMonth(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
      >
        <option value="">All Months</option>
        <option value="January">January</option>
        <option value="February">February</option>
        <option value="March">March</option>
        <option value="April">April</option>
        <option value="May">May</option>
        <option value="June">June</option>
        <option value="July">July</option>
        <option value="August">August</option>
        <option value="September">September</option>
        <option value="October">October</option>
        <option value="November">November</option>
        <option value="December">December</option>
      </select>
    </div>

  </div>
      
</div>
<div className="bg-white/70 backdrop-blur-lg p-3  rounded-2xl shadow-md hover:shadow-xl transition h-27">
  <center><h3 className="text-md text-gray-500 font-bold pl-3 pb-2 pt-2">Sum of Expenses</h3></center>
  <center><p className="lg:text-2xl text-lg font-bold text-indigo-700 mt-0 pl-3">{sum}</p></center>
</div>

</div>



{/* Table Section */}
<div className="bg-white rounded-xl shadow-sm ring-1 ring-gray-200 overflow-hidden">

  <table className="w-full border-collapse">

    {/* Table Header */}
    <thead className="bg-indigo-600 text-indigo-50">

      <tr>
        <th className="px-4 py-3 text-sm font-semibold text-center">Date</th>
        <th className="px-4 py-3 text-sm font-semibold text-center">Amount</th>
        <th className="px-4 py-3 text-sm font-semibold text-center">Category</th>
        <th className="px-4 py-3 text-sm font-semibold text-center">Description</th>
        <th className="px-4 py-3 text-sm font-semibold text-center">Actions</th>
      </tr>
    </thead>

    {/* Table Body */}
    <tbody className="divide-y divide-gray-200">
      {expenses.length === 0 ? (
        <tr>
          <td colSpan="5" className="text-center py-6 text-gray-500">
            No expenses found
          </td>
        </tr>
      ) : (
        expenses.map((expense) => (
          <tr
            key={expense.id}
            className="hover:bg-gray-50 transition"
          >
            {editingId === expense.id ? (
              <>
                <td className="px-4 py-3 text-center">{expense.date}</td>

                <td className="px-4 py-3">
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({ ...formData, amount: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-indigo-400"
                  />
                </td>

                <td className="px-4 py-3">
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-indigo-400"
                  >
                    <option value="">Select</option>
                    <option value="Food">Food</option>
                    <option value="Transport">Transport</option>
                    <option value="Bills">Bills</option>
                    <option value="Others">Others</option>
                  </select>
                </td>

                <td className="px-4 py-3">
                  <input
                  
                    type="text"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 rounded-lg px-2 py-1 focus:ring-2 focus:ring-indigo-400"
                  />
                </td>

                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => handleUpdate(expense.id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-lg mr-2"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded-lg"
                  >
                    Cancel
                  </button>
                </td>
              </>
            ) : (
              <>
                <td className="px-4 py-3 text-center">{expense.date}</td>
                <td className="px-4 py-3 text-center font-medium">
                  ₹ {expense.amount}
                </td>
                <td className="px-4 py-3 text-center">{expense.category}</td>
                <td className="px-4 py-3 text-center">{expense.description}</td>

                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => handleEdit(expense)}
                    className="bg-indigo-500 hover:bg-indigo-600 text-white px-3 py-1 rounded-lg mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(expense.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                  >
                    Delete
                  </button>
                </td>
              </>
            )}
          </tr>
        ))
      )}
    </tbody>

  </table>
</div>

    </div>
  );
}

export default ExpenseList;
