import React, { useState } from "react";
import "./Weather.css";

import search_icon from "../assets/search (1).png";
import sun_icon from "../assets/sun.png";
import windy_icon from "../assets/windy.png";

function Weather() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState("--");
  const [wind, setWind] = useState("--");
  const [location, setLocation] = useState("City");

  const search = async () => {
    if (city === "") return;

    try {
      // 1️⃣ City → Latitude & Longitude
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
      const geoRes = await fetch(geoUrl);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        alert("City not found");
        return;
      }

      const { latitude, longitude, name } = geoData.results[0];

      // 2️⃣ Weather API
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
      const weatherRes = await fetch(weatherUrl);
      const weatherData = await weatherRes.json();

      setTemp(weatherData.current_weather.temperature);
      setWind(weatherData.current_weather.windspeed);
      setLocation(name);

    } catch (error) {
      alert("Something went wrong");
      console.error(error);
    }
  };

  return (
    <div className="weather">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <img src={search_icon} alt="search" onClick={search} />
      </div>

      <img src={sun_icon} alt="weather" className="weather-icon" />

      <p className="temperature">{temp}°C</p>
      <p className="location">{location}</p>

      <div className="weather-data">
        <div className="col">
          <img src={windy_icon} alt="wind" />
          <div>
            <p>{wind} km/h</p>
            <span>Wind Speed</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Weather;