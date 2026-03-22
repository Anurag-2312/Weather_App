import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./infoBox";
import "./WeatherApp.css";

const defaultWeatherInfo = {
  city: "Delhi",
  country: "IN",
  temperature: 25,
  tempMin: 22,
  tempMax: 29,
  humidity: 48,
  windSpeed: 4.12,
  feelsLike: 26,
  pressure: 1012,
  visibility: 6000,
  condition: "Clear",
  description: "bright afternoon sky",
  icon: "01d",
  sunrise: 1710981300,
  sunset: 1711025700,
  timezone: 19800,
  isDay: true,
};

function getWeatherTheme(info) {
  const condition = info.condition?.toLowerCase() ?? "";

  if (!info.isDay) {
    return "night";
  }

  if (
    condition.includes("thunderstorm") ||
    condition.includes("rain") ||
    condition.includes("drizzle")
  ) {
    return "rain";
  }

  if (condition.includes("snow") || info.temperature <= 10) {
    return "winter";
  }

  if (condition.includes("cloud")) {
    return "cloud";
  }

  if (
    condition.includes("mist") ||
    condition.includes("fog") ||
    condition.includes("haze") ||
    condition.includes("smoke")
  ) {
    return "mist";
  }

  if (info.temperature >= 32) {
    return "summer";
  }

  return "clear";
}

export default function WeatherApp() {
  const [weatherInfo, setWeatherInfo] = useState(defaultWeatherInfo);

  const theme = getWeatherTheme(weatherInfo);

  const updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <main className={`weather-app theme-${theme}`}>
      <div className="weather-app_orb weather-app_orb-one"></div>
      <div className="weather-app_orb weather-app_orb-two"></div>
      <section className="weather-app_shell">
        <div className="weather-app_intro">
          <p className="weather-app_eyebrow">Weather dashboard</p>
          <h1 className="weather-app_title">A forecast that feels alive.</h1>
          <p className="weather-app_subtitle">
            Search any city and get a cleaner, mood-based weather experience
            with adaptive backgrounds, live conditions, and day-night cues.
          </p>
        </div>
        <div className="weather-app_content">
          <SearchBox updateInfo={updateInfo} theme={theme} />
          <InfoBox info={weatherInfo} theme={theme} />
        </div>
      </section>
    </main>
  );
}
