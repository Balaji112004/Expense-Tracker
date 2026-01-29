import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Home, PlusCircle, List, UserPlus, LogIn, LogOut, Menu, X } from "lucide-react";
import { useUser } from "./context/UserContext.jsx";

function Nav() {
  const { user, logout } = useUser();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false); // 👈 mobile toggle state

  const handleLogout = () => {
    logout();
    navigate("/login");
    setIsOpen(false); // close sidebar after logout (mobile)
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-100">


      {/* ======= MOBILE HEADER ONLY ======= */}
      <div className="md:hidden flex items-center justify-between p-4 bg-indigo-600 shadow">
        <h1 className="text-2xl font-bold text-white">SmartExpense</h1>
        <button onClick={() => setIsOpen(true)}>
          <Menu className="text-white" size={28} />
        </button>
      </div>

      {/* ======= SIDEBAR ======= */}
      <aside
        className={`w-64 bg-white shadow-lg flex flex-col p-6 transform transition-transform duration-300
        fixed md:relative h-full z-50
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >

        {/* Close button only on mobile */}
        <button className="md:hidden mb-4" onClick={() => setIsOpen(false)}>
          <X size={28} className="text-gray-600" />
        </button>

        <h1 className="text-2xl font-bold text-indigo-600 mb-1">SmartExpense</h1>
        <p className="text-sm text-gray-500 mb-8">Personal Finance Tracker</p>
<nav className="flex flex-col space-y-2">

  {/* ===== PROTECTED LINKS (Logged-in users only) ===== */}
  {user && (
    <>
      <NavLink
        to="/dashboard"
        onClick={() => setIsOpen(false)}
        className={({ isActive }) =>
          `flex items-center gap-2 p-2 rounded-lg transition ${
            isActive
              ? "bg-indigo-100 text-indigo-700 font-semibold"
              : "text-gray-700 hover:bg-gray-100"
          }`
        }
      >
        <Home size={18} /> Dashboard
      </NavLink>

      <NavLink
        to="/addExpense"
        onClick={() => setIsOpen(false)}
        className={({ isActive }) =>
          `flex items-center gap-2 p-2 rounded-lg transition ${
            isActive
              ? "bg-indigo-100 text-indigo-700 font-semibold"
              : "text-gray-700 hover:bg-gray-100"
          }`
        }
      >
        <PlusCircle size={18} /> Add Expense
      </NavLink>

      <NavLink
        to="/expenseList"
        onClick={() => setIsOpen(false)}
        className={({ isActive }) =>
          `flex items-center gap-2 p-2 rounded-lg transition ${
            isActive
              ? "bg-indigo-100 text-indigo-700 font-semibold"
              : "text-gray-700 hover:bg-gray-100"
          }`
        }
      >
        <List size={18} /> Expense List
      </NavLink>

      <div className="border-t border-gray-200 my-3"></div>

      <button
        onClick={handleLogout}
        className="flex items-center gap-2 p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition"
      >
        <LogOut size={18} /> Logout
      </button>

      <div className="flex items-center gap-2 p-2 rounded-lg bg-indigo-100 text-indigo-700 font-semibold">
        Welcome, {user.username}
      </div>
    </>
  )}

  {/* ===== AUTH LINKS (Not logged in) ===== */}
  {!user && (
    <>
      <NavLink
        to="/login"
        onClick={() => setIsOpen(false)}
        className={({ isActive }) =>
          `flex items-center gap-2 p-2 rounded-lg transition ${
            isActive
              ? "bg-indigo-100 text-indigo-700 font-semibold"
              : "text-gray-700 hover:bg-gray-100"
          }`
        }
      >
        <LogIn size={18} /> Login
      </NavLink>

      <NavLink
        to="/register"
        onClick={() => setIsOpen(false)}
        className={({ isActive }) =>
          `flex items-center gap-2 p-2 rounded-lg transition ${
            isActive
              ? "bg-indigo-100 text-indigo-700 font-semibold"
              : "text-gray-700 hover:bg-gray-100"
          }`
        }
      >
        <UserPlus size={18} /> Register
      </NavLink>
    </>
  )}

</nav>


        <div className="mt-auto text-xs text-gray-400 text-center pt-4 border-t">
          © 2025 SmartExpense
        </div>
      </aside>

      {/* ===== Overlay when sidebar open (mobile) ===== */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/40 md:hidden"
        ></div>
      )}

      {/* Content */}
      <main className="flex-1 bg-gray-50 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default Nav;
  