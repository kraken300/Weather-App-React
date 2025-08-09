import { useState, useEffect } from 'react';
import WeatherCard from './components/WeatherCard';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    let html = document.documentElement
    if (html.classList.contains("dark")) {
      html.classList.remove("dark");
      html.classList.add("light");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      html.classList.remove("light");
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  }

  useEffect(() => {
    let theme = localStorage.getItem("theme");
    let html = document.documentElement;
    if (theme) {
      html.classList.add(theme);
      setDarkMode(theme === "dark");
    } else {
      html.classList.add("light");
    }
  }, []);

  const fetchWeather = async () => {
    if (!city) return;
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      if (data.cod === 200) setWeather(data);
      else alert("City not found");
    } catch (error) {
      console.error(error);
      alert("Error fetching weather data");
    }
  }

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center p-6
        bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500
        dark:from-gray-900 dark:via-gray-800 dark:to-gray-900
        transition-colors duration-500`}
    >
      <div className="bg-white/20 dark:bg-gray-900/60 backdrop-blur-sm p-6 rounded-2xl shadow-xl max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold text-white">🌤️ Weather App</h1>
          <button
            onClick={toggleDarkMode}
            className="text-white bg-indigo-600 dark:bg-indigo-500 px-3 py-1 rounded-md hover:bg-indigo-700 dark:hover:bg-indigo-400 transition cursor-pointer"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? "🌞 Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="flex items-center justify-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter city name"
            className="w-full px-4 py-2 rounded-lg text-gray-800 bg-white/90 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition dark:bg-gray-800 dark:text-gray-200 dark:placeholder-gray-400"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg shadow transition dark:bg-indigo-500 dark:hover:bg-indigo-600 cursor-pointer"
            onClick={fetchWeather}
          >
            Search
          </button>
        </div>

        {weather && <WeatherCard weather={weather} />}
      </div>
    </div>
  )
}

export default App;
