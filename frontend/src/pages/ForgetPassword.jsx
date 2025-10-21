import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Cloud } from "lucide-react";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await axios.post("http://localhost:5000/api/auth/forgot-password", { email });
      setMessage("✅ Password reset link sent to your email.");
    } catch (err) {
      setMessage("❌ Failed to send reset link. Please check your email and try again.");
    } finally {
      setLoading(false);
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
          <h1 className="text-2xl font-bold text-emerald-900">Forgot Password 🌦️</h1>
          <p className="text-gray-600 text-sm mt-1">
            Enter your email and we’ll send you a reset link
          </p>
        </div>

        {/* Message */}
        {message && (
          <p
            className={`text-center text-sm mb-4 ${
              message.includes("✅") ? "text-emerald-700" : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-900 text-white py-2.5 rounded-lg font-semibold hover:bg-emerald-800 transition-all duration-200"
          >
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        {/* Links */}
        <p className="text-center text-gray-600 text-sm mt-6">
          Remembered your password?{" "}
          <Link to="/login" className="text-emerald-800 font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;


