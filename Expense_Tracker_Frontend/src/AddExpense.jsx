import React, { useState } from "react";
import axios from "axios";
import { useUser } from "./context/UserContext";

function AddExpense() {
  const { user } = useUser(); //  Get user details from context
  const [expense, setExpense] = useState({
    amount: "",
    category: "",
    description: "",
    date:"",
    // month: "",
    // year: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });
  };

  // Handle form submit
 const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");
  setMessage("");

  const token = localStorage.getItem("token");

  if (!token) {
    setError("You must be logged in to add expenses.");
    return;
  }

  try {
    const response = await axios.post(
  "http://localhost:8080/api/expense/add",
  expense,
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);


    if (response.status === 200) {
      setMessage("Expense added successfully!");
      setExpense({
        amount: "",
        category: "",
        description: "",
        date: "",
      });
    }
  } catch (err) {
    console.error(err);
    setError("Failed to add expense. Try again.");
  }
};

  return (
    <div className="flex flex-col items-center mt-8">
      <h1 className="font-extrabold text-4xl  mb-13">Add Expense</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-80 lg:w-150 space-y-5"
      >
        
        {/* Category */}
        <div>
          <label className="block text-sm font-semibold mb-1">Category</label>
          <select
            name="category"
            value={expense.category}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Bills">Bills</option>
            <option value="Shopping">Shopping</option>
            <option value="Others">Others</option>
          </select>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-semibold mb-1">Amount (₹)</label>
          <input
            type="number"
            name="amount"
            value={expense.amount}
            onChange={handleChange}
            placeholder="Enter amount"
            required
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold mb-1">Description</label>
          <textarea
            name="description"
            value={expense.description}
            onChange={handleChange}
            placeholder="Enter description"
            rows="2"
            required
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
          ></textarea>
        </div>

        {/* Month */}
    
        <div>
          <label className="block text-sm font-semibold mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={expense.date}
            onChange={handleChange}
            // placeholder="Enter amount"
            required
            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
          />
        </div>
        {/* Year */}
  

        {/* Buttons */}
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition"
        >
          Add Expense
        </button>

        {/* Messages */}
        {message && (
          <p className="text-green-600 text-center font-medium">{message}</p>
        )}
        {error && <p className="text-red-500 text-center">{error}</p>}
      </form>
    </div>
  );
}

export default AddExpense;
