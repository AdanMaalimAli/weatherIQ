import { useEffect, useState } from "react";
import {
  Cloud,
  Droplets,
  Wind,
  ThermometerSun,
  MessageSquare,
  LogOut,
  Sprout,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion } from "framer-motion";

const Dashboard = () => {
  const [weather, setWeather] = useState(null);
  const [advice, setAdvice] = useState("");
  const [latestAnswer, setLatestAnswer] = useState("");
  const [loading, setLoading] = useState(true);
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How will the weather affect crops this week?",
      answer:
        "This week’s moderate temperatures and humidity levels are favorable for maize and bean crops. Avoid overwatering and monitor for pests.",
    },
    {
      question: "When should I expect rainfall in Garissa?",
      answer:
        "Light rainfall is expected in Garissa by the weekend. Farmers are advised to prepare for short showers beneficial for soil moisture.",
    },
    {
      question: "What’s the best planting time for maize this season?",
      answer:
        "The ideal planting time is expected within the next two weeks, once the early rains stabilize. Ensure proper soil preparation before planting.",
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const weatherData = {
          name: "Nairobi",
          main: { temp: 28, humidity: 65 },
          weather: [{ description: "clear sky" }],
          wind: { speed: 3.5 },
        };
        setWeather(weatherData);
        setAdvice(
          "Based on current weather conditions, it’s a good time to irrigate moderately — humidity is stable, and temperatures are ideal for most crops."
        );
        setLatestAnswer(
          "Rainfall in Garissa is expected to increase slightly over the next few days. Farmers are advised to prepare for light showers that could benefit early planting."
        );
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading)
    return (
      <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-200">
        <Cloud className="w-16 h-16 text-emerald-700 animate-pulse mb-4" />
        <p className="text-gray-700 text-lg font-medium">
          Fetching latest weather data...
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-emerald-100 to-emerald-200 text-gray-800">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/60 backdrop-blur-md border-b border-gray-200 shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-emerald-900 p-2 rounded-lg">
              <Cloud className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-emerald-900">
                SmartClimate
              </h1>
              <p className="text-xs text-gray-500">Dashboard</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <a
              href="/chatbox"
              className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-900 hover:bg-emerald-800 text-white rounded-lg transition-all duration-200 font-medium text-sm shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat Assistant</span>
            </a>
            <button
              onClick={() => (window.location.href = "/")}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-white/70 hover:bg-white text-gray-800 border border-gray-200 rounded-lg transition-colors duration-200 font-medium text-sm shadow-sm"
            >
              <LogOut className="w-4 h-4 text-emerald-800" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-emerald-900 mb-2">
              Welcome back 👋
            </h2>
            <p className="text-gray-600">
              Here's what's happening with your climate today
            </p>
          </div>

          {/* Weather Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <WeatherCard
              icon={<ThermometerSun className="w-6 h-6 text-emerald-800" />}
              title="Temperature"
              value={`${weather.main.temp}°C`}
              bg="bg-emerald-100"
            />
            <WeatherCard
              icon={<Droplets className="w-6 h-6 text-emerald-800" />}
              title="Humidity"
              value={`${weather.main.humidity}%`}
              bg="bg-emerald-100"
            />
            <WeatherCard
              icon={<Wind className="w-6 h-6 text-emerald-800" />}
              title="Wind Speed"
              value={`${weather.wind.speed} m/s`}
              bg="bg-emerald-100"
            />
            <WeatherCard
              icon={<Cloud className="w-6 h-6 text-emerald-800" />}
              title="Condition"
              value={weather.weather[0].description}
              bg="bg-emerald-100"
            />
          </div>

          {/* Weather Details & Advice */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* Weather Details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2 bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-emerald-900">
                  Current Weather
                </h3>
                <Cloud className="w-6 h-6 text-emerald-800" />
              </div>

              <div className="space-y-4 text-gray-700">
                <p>
                  <strong>Location:</strong> {weather.name}
                </p>
                <p>
                  <strong>Temperature:</strong> {weather.main.temp}°C
                </p>
                <p>
                  <strong>Humidity:</strong> {weather.main.humidity}%
                </p>
                <p>
                  <strong>Wind:</strong> {weather.wind.speed} m/s
                </p>
                <p className="capitalize">
                  <strong>Condition:</strong> {weather.weather[0].description}
                </p>
              </div>

              <div className="mt-6 p-5 bg-emerald-50 rounded-lg border border-emerald-100 shadow-sm">
                <h4 className="text-lg font-semibold text-emerald-900 mb-2">
                  Latest Climate Insight
                </h4>
                <p className="text-gray-700 leading-relaxed">{latestAnswer}</p>
              </div>
            </motion.div>

            {/* AI Advice */}
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl shadow-sm border border-green-100 p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-emerald-900 p-3 rounded-lg">
                  <Sprout className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    AI Farming Advice
                  </h3>
                  <p className="text-sm text-gray-500">Personalized insights</p>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-green-100">
                <p className="text-gray-700 leading-relaxed text-sm">{advice}</p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-emerald-900">
                  Common Climate Questions
                </h3>
                <p className="text-sm text-gray-500">
                  Frequently asked by farmers & community members
                </p>
              </div>
              <div className="bg-emerald-100 p-3 rounded-lg">
                <MessageSquare className="w-6 h-6 text-emerald-800" />
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {faqs.map((faq, i) => (
                <div key={i} className="py-4">
                  <button
                    className="w-full flex justify-between items-center text-left focus:outline-none"
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  >
                    <span className="text-gray-900 font-medium text-base">
                      {faq.question}
                    </span>
                    {openIndex === i ? (
                      <ChevronUp className="w-5 h-5 text-emerald-800" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-emerald-800" />
                    )}
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === i ? "max-h-40 mt-3" : "max-h-0"
                    }`}
                  >
                    <p className="text-gray-700 bg-emerald-50 p-3 rounded text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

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

const WeatherCard = ({ icon, title, value, bg }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="bg-white/80 backdrop-blur-md rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
  >
    <div className={`${bg} p-3 rounded-lg mb-3`}>{icon}</div>
    <p className="text-gray-600 text-sm mb-1">{title}</p>
    <p className="text-3xl font-bold text-gray-900 capitalize">{value}</p>
  </motion.div>
);

export default Dashboard;
