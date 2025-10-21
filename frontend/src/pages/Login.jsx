import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Cloud } from "lucide-react";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", formData);
      localStorage.setItem("token", res.data.token);
      setMessage("✅ Login successful! Redirecting...");
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Login failed. Check your credentials.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-200 p-4">
      <div className="bg-white/80 backdrop-blur-md shadow-lg rounded-2xl p-8 w-full max-w-md border border-gray-200">
        {/* Logo / Title */}
        <div className="flex flex-col items-center mb-6">
          <div className="bg-emerald-900 p-3 rounded-xl mb-3">
            <Cloud className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-emerald-900">Welcome Back 🌿</h1>
          <p className="text-gray-600 text-sm mt-1">Login to your SmartClimate account</p>
        </div>

        {/* Message */}
        {message && (
          <p
            className={`text-center text-sm mb-4 ${
              message.includes("successful") ? "text-emerald-700" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-900 text-white py-2.5 rounded-lg font-semibold hover:bg-emerald-800 transition-all duration-200"
          >
            Login
          </button>
        </form>

        {/* Links */}
        <p className="text-center text-gray-600 text-sm mt-6">
          Forgot your password?{" "}
          <Link to="/forget-password" className="text-emerald-800 font-medium hover:underline">
            Reset here
          </Link>
        </p>

        <p className="text-center text-gray-600 text-sm mt-2">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-emerald-800 font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

