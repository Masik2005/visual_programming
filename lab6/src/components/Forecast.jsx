import React, { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "2b6c45bd09121063e4561a016d39751d"; 

function Forecast({ city }) {
  const [forecast, setForecast] = useState(null);

  useEffect(() => {
    async function fetchForecast() {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
        );
        setForecast(response.data);
      } catch (error) {
        console.error("Error fetching forecast data:", error);
      }
    }

    fetchForecast();
  }, [city]);

  return (
    <div className="bg-white text-black p-4 rounded-lg shadow-lg w-80 mt-4">
      <h2 className="text-lg font-bold mb-2">5-Day Forecast</h2>
      {forecast ? (
        <div className="space-y-2">
          {forecast.list
            .filter((_, index) => index % 8 === 0) 
            .map((day, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="font-semibold">
                  {new Date(day.dt * 1000).toLocaleDateString("en-US", {
                    weekday: "short",
                  })}
                </span>
                <img
                  src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
                  alt={day.weather[0].description}
                  className="w-8 h-8"
                />
                <span>{Math.round(day.main.temp)}°C</span>
              </div>
            ))}
        </div>
      ) : (
        <p>Loading forecast...</p>
      )}
    </div>
  );
}

export default Forecast;
