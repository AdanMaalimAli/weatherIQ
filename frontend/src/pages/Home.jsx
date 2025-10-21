import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { CloudSun, Leaf, AlertTriangle } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-emerald-100 via-lime-100 to-amber-100 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white/70 backdrop-blur-md shadow-md sticky top-0 z-50">
        <h1
          className="text-3xl font-extrabold text-emerald-800 cursor-pointer hover:text-emerald-600 transition"
          onClick={() => navigate("/")}
        >
          🌦️ SmartClimate
        </h1>
        <div className="space-x-4">
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 border border-emerald-800 text-emerald-800 font-semibold rounded-lg hover:bg-emerald-800 hover:text-white transition duration-300"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-5 py-2 bg-emerald-700 text-white font-semibold rounded-lg hover:bg-emerald-800 transition duration-300"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center mt-20 px-6">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-6xl font-extrabold text-emerald-900 mb-6 leading-tight drop-shadow-md"
        >
          Empowering Communities with <br />
          <span className="text-lime-700">Smart Climate Insights</span> ☀️🌿
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg text-gray-700 max-w-2xl leading-relaxed"
        >
          Stay informed and stay prepared. Get localized weather updates,
          early climate alerts, and farming insights — all personalized to your
          needs.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => navigate("/dashboard")}
          className="mt-10 px-10 py-4 bg-emerald-700 text-white font-semibold rounded-full shadow-md hover:bg-emerald-800 transition"
        >
          Go to Dashboard
        </motion.button>
      </section>

      {/* Features Section */}
      <section className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 px-8 max-w-6xl mx-auto text-center">
        {[
          {
            icon: CloudSun,
            title: "Real-Time Weather",
            desc: "Get accurate local forecasts and alerts tailored to your location.",
          },
          {
            icon: AlertTriangle,
            title: "Climate Alerts",
            desc: "Receive early warnings for extreme weather and climate events.",
          },
          {
            icon: Leaf,
            title: "Farming Insights",
            desc: "Empower farmers with AI-driven recommendations for better yields.",
          },
        ].map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300"
          >
            <feature.icon className="mx-auto text-emerald-700 mb-4 w-12 h-12" />
            <h3 className="text-xl font-semibold text-emerald-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-700">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Climate Wisdom */}
      <section className="mt-24 bg-gradient-to-r from-emerald-200/70 to-lime-200/70 py-16 text-center">
        <h3 className="text-3xl font-bold text-emerald-900 mb-8">
          🌿 Climate Wisdom
        </h3>
        <div className="max-w-3xl mx-auto space-y-6 text-gray-700 italic">
          <p>“The Earth is what we all have in common.” — Wendell Berry</p>
          <p>
            “Someone is sitting in the shade today because someone planted a tree
            a long time ago.” — Warren Buffett
          </p>
          <p>
            “Climate change is not a distant problem — it’s happening here and now.”
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 text-center bg-emerald-50">
        <h3 className="text-4xl font-bold text-emerald-900 mb-6">
          Why Climate Awareness Matters
        </h3>
        <p className="max-w-3xl mx-auto text-gray-700 leading-relaxed text-lg">
          Climate change affects every community. Rising temperatures,
          unpredictable rainfall, and shifting seasons impact food security and
          livelihoods. SmartClimate empowers individuals and farmers with
          real-time updates, accurate forecasts, and AI-powered insights —
          building a more sustainable future.
        </p>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-emerald-900 text-white py-8 text-center">
        <p className="text-base font-semibold">
          © {new Date().getFullYear()} SmartClimate | Built with ❤️ in Kenya
        </p>
        <p className="text-white/80 mt-2">
          Powered by data, driven by community 🌍
        </p>
      </footer>
    </div>
  );
};

export default Home;




