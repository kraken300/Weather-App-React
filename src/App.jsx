import { useState } from 'react';
import WeatherCard from './components/WeatherCard';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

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
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-6">
      <div className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl shadow-xl max-w-md w-full">
        <h1 className="text-3xl font-bold text-white mb-4 text-center">🌤️ Weather App</h1>
        <div className="flex items-center justify-center gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter city name"
            className="w-full px-4 py-2 rounded-lg text-gray-800 bg-white/90 placeholder-gray-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2 rounded-lg shadow transition"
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
