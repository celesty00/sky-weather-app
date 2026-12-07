import { useEffect, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { CITY_NAMES, describeWeather, getCurrentWeather, weatherIcon } from "../services/weatherApi";

export default function Home() {
  const [city, setCity] = useState("Kathmandu");
  const [unit, setUnit] = useLocalStorage("skycast-temperature-unit", "C");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrentRequest = true;

    async function loadWeather() {
      setLoading(true);
      setError("");
      try {
        const result = await getCurrentWeather(city);
        if (isCurrentRequest) setWeather(result);
      } catch (err) {
        if (isCurrentRequest) {
          setWeather(null);
          setError(err.message || "Could not load weather.");
        }
      } finally {
        if (isCurrentRequest) setLoading(false);
      }
    }

    loadWeather();
    return () => { isCurrentRequest = false; };
  }, [city]);

  const current = weather?.current;
  const celsius = current?.temperature_2m;
  const temperature = celsius == null
    ? "--"
    : Math.round(unit === "F" ? (celsius * 9) / 5 + 32 : celsius);
  const feelsLike = current?.apparent_temperature == null
    ? "--"
    : Math.round(unit === "F" ? (current.apparent_temperature * 9) / 5 + 32 : current.apparent_temperature);

  return (
    <main className="page home-page">
      <section className="intro">
        <p className="eyebrow">YOUR DAILY WEATHER</p>
        <h1>Weather, at a glance.</h1>
        <p className="subheading">Check current conditions in cities around the world.</p>
      </section>

      <section className="weather-panel" aria-live="polite">
        <div className="weather-controls">
          <label htmlFor="city-select">Choose a city</label>
          <select id="city-select" value={city} onChange={(event) => setCity(event.target.value)}>
            {CITY_NAMES.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
          <div className="unit-switch" aria-label="Temperature unit">
            <button type="button" className={unit === "C" ? "selected" : ""} onClick={() => setUnit("C")} aria-pressed={unit === "C"}>°C</button>
            <button type="button" className={unit === "F" ? "selected" : ""} onClick={() => setUnit("F")} aria-pressed={unit === "F"}>°F</button>
          </div>
        </div>

        {loading && <p className="status-message">Loading current weather…</p>}
        {error && <div className="error-message" role="alert">{error}</div>}

        {current && !loading && (
          <>
            <div className="current-weather">
              <div>
                <p className="location-label">CURRENT WEATHER IN</p>
                <h2>{city}</h2>
                <p className="condition">{describeWeather(current.weather_code)}</p>
              </div>
              <div className="temperature-display">
                <span className="weather-emoji" aria-hidden="true">{weatherIcon(current.weather_code, current.is_day)}</span>
                <span className="temperature">{temperature}°{unit}</span>
              </div>
            </div>
            <div className="details-grid">
              <div className="detail-card"><span>Feels like</span><strong>{feelsLike}°{unit}</strong></div>
              <div className="detail-card"><span>Humidity</span><strong>{current.relative_humidity_2m}%</strong></div>
              <div className="detail-card"><span>Wind speed</span><strong>{current.wind_speed_10m} km/h</strong></div>
              <div className="detail-card"><span>Precipitation</span><strong>{current.precipitation} mm</strong></div>
            </div>
            <p className="updated">Updated: {current.time.replace("T", " ")} · Local city time</p>
          </>
        )}
      </section>
      <p className="api-note">Weather data provided by Open-Meteo. An internet connection is required.</p>
    </main>
  );
}