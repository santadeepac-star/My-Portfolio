import { useState } from "react";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "a7a1c675e035f7e6bc265721cfe21d7d"; // Replace with your OpenWeatherMap key

  const getWeather = async (e) => {
    if (e) e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    // Reset states
    setError("");
    setData(null);
    setLoading(true);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const result = await res.json();

      if (res.ok) {
        setData(result);
      } else {
        setError("City not found. Please check your spelling.");
      }
    } catch (err) {
      console.error(err); // Logs the real error for debugging
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="weather-container">
      <h1>Weather </h1>

      <form className="weather-input" onSubmit={getWeather}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {data && (
        <div className="weather-result">
          <h3>
            {data.name}, {data.sys.country}
          </h3>
          <div className="weather-details">
            <p className="temp">{Math.round(data.main.temp)}°C</p>
            <p>
              <strong>Condition:</strong> {data.weather[0].description}
            </p>
            <p>
              <strong>Humidity:</strong> {data.main.humidity}%
            </p>
            <p>
              <strong>Wind:</strong> {data.wind.speed} m/s
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;