import axios from "axios";

const API_KEY = "2b6c45bd09121063e4561a016d39751d"; 
const BASE_URL = "https://api.openweathermap.org/data/2.5/";

export async function getWeather(city) {
  try {
    const response = await axios.get(`${BASE_URL}weather`, {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching weather data:", error);
    return null;
  }
}
