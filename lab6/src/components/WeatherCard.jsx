import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "2b6c45bd09121063e4561a016d39751d";

function WeatherCard({ city }) {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        setWeather(response.data);
      } catch (error) {
        console.error("Error fetching weather data:", error);
      }
    }

    fetchWeather();
  }, [city]);

  return (
    <div className="bg-white text-black p-6 rounded-lg shadow-lg w-80 mt-4">
      {weather ? (
        <>
          <h2 className="text-xl font-bold">{weather.name}</h2>
          <p className="text-lg">{weather.main.temp}°C</p>
          <p>{weather.weather[0].description}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default WeatherCard;
