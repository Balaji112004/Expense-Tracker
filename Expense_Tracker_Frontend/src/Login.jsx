import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useUser } from "./context/UserContext.jsx"; //  Import UserContext hook
import { jwtDecode } from "jwt-decode";



function Login() {
  const [formData, setFormData] = useState({
    mobileNo: "",
    password: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const { setUser } = useUser(); //  Access setUser from context

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const response = await axios.post(
      "http://localhost:8080/api/auth/login",
      formData
    );

    const { token, user } = response.data;

    // Store token
    localStorage.setItem("token", token);

    // Store user in context
    setUser({
      id: user.id,
      username: user.username,
     
    });
    localStorage.setItem("user", JSON.stringify({
      id: user.id,
      username: user.username,  
    }));

    navigate("/dashboard");
  } catch (err) {
    console.error(err);
    setError("Invalid username or password");
    setFormData((prev) => ({ ...prev, password: "" }));
  }
};




  return (
    <div className="flex items-center justify-center h-screen bg-gray-50">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-1">Mobile</label>
                <input
                  type="text"
                  name="mobileNo"                
                  placeholder="Enter your Mobile Number"
                  value={formData.mobileNo}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                />

          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Login
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-gray-500">
          Don’t have an account?{" "}
          <a href="/register" className="text-indigo-600 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
