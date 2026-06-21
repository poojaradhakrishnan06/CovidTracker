import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://disease.sh/v3/covid-19/countries")
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  const filteredCountries = countries.filter((country) =>
    country.country.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🦠 COVID-19 Health Stats Tracker</h1>

      <input
        type="text"
        placeholder="🔍 Search Country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <div className="card-container">
        {filteredCountries.map((country) => (
          <div className="card" key={country.country}>
            <img
              src={country.countryInfo.flag}
              alt={country.country}
              className="flag"
            />

            <h2>{country.country}</h2>

            <p>📌 Cases: {country.cases.toLocaleString()}</p>
            <p>💚 Recovered: {country.recovered.toLocaleString()}</p>
            <p>💀 Deaths: {country.deaths.toLocaleString()}</p>

            {country.cases > 1000000 && (
              <span className="alert">
                ⚠ High Risk Country
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;