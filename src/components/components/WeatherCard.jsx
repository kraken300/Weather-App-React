function WeatherCard({ weather }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md mt-4 text-center">
      <h2 className="text-2xl font-bold">{weather.name}</h2>
      <p className="text-gray-600 capitalize">{weather.weather[0].description}</p>
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt=""
        className="mx-auto"
      />
      <p className="text-4xl text-blue-500 font-bold">{Math.round(weather.main.temp)}°C</p>
    </div>
  )
}

export default WeatherCard;
