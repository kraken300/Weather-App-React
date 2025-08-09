function WeatherCard({ weather }) {
  const { name, main, weather: details, wind } = weather;
  const icon = details[0].icon;
  const description = details[0].description;

  return (
    <div
      className="mt-6 bg-white shadow-2xl rounded-2xl overflow-hidden w-full
                 dark:bg-gray-800 dark:shadow-indigo-900/50"
    >
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-4 text-white flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">{name}</h2>
          <p className="capitalize text-sm">{description}</p>
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt={description}
          className="w-16 h-16"
        />
      </div>

      <div
        className="p-6 grid grid-cols-2 gap-4 text-center text-gray-700
                   dark:text-gray-300"
      >
        <div>
          <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
            {Math.round(main.temp)}°C
          </p>
          <p className="text-sm">Temperature</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-pink-500 dark:text-pink-400">
            {Math.round(main.feels_like)}°C
          </p>
          <p className="text-sm">Feels Like</p>
        </div>
        <div>
          <p className="text-2xl font-semibold">{main.humidity}%</p>
          <p className="text-sm">Humidity</p>
        </div>
        <div>
          <p className="text-2xl font-semibold">{wind.speed} m/s</p>
          <p className="text-sm">Wind</p>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard;
