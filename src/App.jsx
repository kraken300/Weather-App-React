import { useState } from 'react';

const API_KEY = "31e31ed7bae8e03c8e190ff01b171221";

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
      alert("Failed to fetch weather");
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center">
      <input
        className="border p-2"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="City name"
      />
      <button onClick={fetchWeather} className="bg-blue-500 text-white px-4 py-2 mt-2">Search</button>
      {weather && (
        <div className="mt-4">
          <h1>{weather.name}</h1>
          <p>{weather.main.temp}°C</p>
          <p>{weather.weather[0].description}</p>
        </div>
      )}
    </div>
  )
}

export default App;
