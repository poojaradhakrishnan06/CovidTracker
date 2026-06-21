import React, { useState } from "react";

function StudentForm() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "07e21da8775d4ae542422caa305c2280";

  const getWeather = async () => {

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();
    setWeather(data);
  };

  return (
    <div className="container">
      <div className="card">

        <h1>🌦 Weather App</h1>

        <input
          type="text"
          placeholder="Enter City Name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>
          Search
        </button>

        {weather && weather.main && (
          <div>

            <h2>{weather.name}</h2>

            <h3>{weather.main.temp}°C</h3>

            <p>Humidity : {weather.main.humidity}%</p>

            <p>Wind Speed : {weather.wind.speed}</p>

          </div>
        )}

      </div>
    </div>
  );
}

export default StudentForm;