import { useNavigate } from "react-router-dom";


const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-200 to-blue-500 flex flex-col text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 bg-white/30 backdrop-blur-md shadow-md">
        <h1
          className="text-2xl font-bold text-blue-800 cursor-pointer"
          onClick={() => navigate("/")}
        >
          🌦️ SmartClimate
        </h1>
        <div className="space-x-4">
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2 bg-transparent border border-blue-800 text-blue-800 rounded-lg hover:bg-blue-800 hover:text-white transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-5 py-2 bg-blue-800 text-white rounded-lg hover:bg-blue-900 transition"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center text-center mt-16 px-6">
        <h2 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
          Empowering Communities with Smart Climate Insights ☀️🌍
        </h2>
        <p className="text-lg text-white/90 max-w-2xl leading-relaxed">
          Stay informed and stay prepared. Get localized weather updates, early
          climate alerts, and farming insights — all personalized to your needs.
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          className="mt-8 px-8 py-3 bg-white text-blue-800 font-semibold rounded-full shadow-lg hover:bg-blue-100 transition"
        >
          Go to Dashboard
        </button>
      </section>

      {/* Climate Quotes Section */}
      <section className="mt-20 px-6 py-12 bg-white/30 backdrop-blur-md text-center">
        <h3 className="text-2xl font-semibold text-white mb-6">
          🌿 Climate Wisdom
        </h3>
        <div className="max-w-3xl mx-auto space-y-6 text-white/90 italic">
          <p>“The Earth is what we all have in common.” — Wendell Berry</p>
          <p>
            “Someone is sitting in the shade today because someone planted a tree
            a long time ago.” — Warren Buffett
          </p>
          <p>
            “Climate change is not a distant problem — it’s happening here and
            now.”
          </p>
        </div>
      </section>

      {/* About Climate Section */}
      <section className="py-16 px-6 text-center bg-white/20 backdrop-blur-lg">
        <h3 className="text-3xl font-bold text-white mb-6">
          Why Climate Awareness Matters
        </h3>
        <p className="max-w-3xl mx-auto text-white/90 leading-relaxed">
          Climate change affects every community. Rising temperatures, unpredictable
          rainfall, and shifting seasons impact food security and livelihoods.
          SmartClimate empowers individuals and farmers with real-time updates,
          accurate forecasts, and AI-powered insights — all to build a
          sustainable future.
        </p>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-white/30 backdrop-blur-lg py-4 text-center text-white text-sm">
        © {new Date().getFullYear()} SmartClimate | Built with ❤️ in Kenya
      </footer>
    </div>
  );
};

export default Home;
