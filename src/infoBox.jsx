import AcUnitRoundedIcon from "@mui/icons-material/AcUnitRounded";
import AirRoundedIcon from "@mui/icons-material/AirRounded";
import CloudRoundedIcon from "@mui/icons-material/CloudRounded";
import DeviceThermostatRoundedIcon from "@mui/icons-material/DeviceThermostatRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import NightsStayRoundedIcon from "@mui/icons-material/NightsStayRounded";
import ThunderstormRoundedIcon from "@mui/icons-material/ThunderstormRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import WaterDropRoundedIcon from "@mui/icons-material/WaterDropRounded";
import WbSunnyRoundedIcon from "@mui/icons-material/WbSunnyRounded";
import "./infoBox.css";

function capitalizeWords(value) {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatLocalTime(timestamp, timezoneOffset) {
  const localTime = new Date((timestamp + timezoneOffset) * 1000);

  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(localTime);
}

function getConditionIcon(info) {
  const condition = info.condition?.toLowerCase() ?? "";

  if (!info.isDay) {
    return <NightsStayRoundedIcon fontSize="inherit" />;
  }

  if (
    condition.includes("thunderstorm") ||
    condition.includes("rain") ||
    condition.includes("drizzle")
  ) {
    return <ThunderstormRoundedIcon fontSize="inherit" />;
  }

  if (condition.includes("snow") || info.temperature <= 10) {
    return <AcUnitRoundedIcon fontSize="inherit" />;
  }

  if (condition.includes("cloud")) {
    return <CloudRoundedIcon fontSize="inherit" />;
  }

  return <WbSunnyRoundedIcon fontSize="inherit" />;
}

function getHeadline(info) {
  const condition = info.condition?.toLowerCase() ?? "";

  if (!info.isDay) {
    return "Night outlook";
  }

  if (
    condition.includes("thunderstorm") ||
    condition.includes("rain") ||
    condition.includes("drizzle")
  ) {
    return "Rain-ready forecast";
  }

  if (condition.includes("snow") || info.temperature <= 10) {
    return "Winter air snapshot";
  }

  if (condition.includes("cloud")) {
    return "Soft and cloudy";
  }

  if (info.temperature >= 32) {
    return "Summer energy";
  }

  return "Bright day forecast";
}

function getInsight(info) {
  if (!info.isDay) {
    return "The city has shifted into evening mode, so expect calmer tones and cooler air than peak daylight hours.";
  }

  if (info.humidity >= 70) {
    return "Humidity is running high today, so the air may feel heavier than the temperature suggests.";
  }

  if (info.windSpeed >= 8) {
    return "A breezier pattern is moving through, which should make the outdoor feel more dynamic.";
  }

  if (info.temperature >= 32) {
    return "It is a warm-weather setup, so lighter clothing and extra hydration will probably feel best.";
  }

  if (info.temperature <= 12) {
    return "There is a colder edge to the air, so layers will help keep things comfortable.";
  }

  return "Conditions look fairly balanced, making this a comfortable all-round weather window.";
}

export default function InfoBox({ info, theme }) {
  const weatherIconUrl = info.icon
    ? `https://openweathermap.org/img/wn/${info.icon}@2x.png`
    : "";

  const metrics = [
    {
      label: "Feels like",
      value: `${Math.round(info.feelsLike)}\u00B0C`,
      icon: <DeviceThermostatRoundedIcon fontSize="inherit" />,
    },
    {
      label: "Humidity",
      value: `${info.humidity}%`,
      icon: <WaterDropRoundedIcon fontSize="inherit" />,
    },
    {
      label: "Wind",
      value: `${info.windSpeed} m/s`,
      icon: <AirRoundedIcon fontSize="inherit" />,
    },
    {
      label: "Visibility",
      value: `${(info.visibility / 1000).toFixed(1)} km`,
      icon: <VisibilityRoundedIcon fontSize="inherit" />,
    },
  ];

  return (
    <section className="info-box">
      <article className={`weather-card weather-card-${theme}`}>
        <div className="weather-card_top">
          <div className="weather-card_visual">
            <div className="weather-card_symbol">{getConditionIcon(info)}</div>
            <div className="weather-card_identity">
              <p className="weather-card_headline">{getHeadline(info)}</p>
              <h2 className="weather-card_temperature">
                {Math.round(info.temperature)}&deg;C
              </h2>
              <div className="weather-card_location">
                <LocationOnRoundedIcon fontSize="inherit" />
                <span>
                  {info.city}
                  {info.country ? `, ${info.country}` : ""}
                </span>
              </div>
            </div>
          </div>
          <div className="weather-card_badges">
            <span className="weather-card_badge">
              {capitalizeWords(info.description)}
            </span>
            <span className="weather-card_badge">
              {info.isDay ? "Daylight" : "Night mode"}
            </span>
            {weatherIconUrl && (
              <img
                className="weather-card_api-icon"
                src={weatherIconUrl}
                alt={info.description}
              />
            )}
          </div>
        </div>

        <p className="weather-card_insight">{getInsight(info)}</p>

        <div className="weather-card_range">
          <div>
            <span className="weather-card_range-label">Low</span>
            <strong>{Math.round(info.tempMin)}&deg;C</strong>
          </div>
          <div>
            <span className="weather-card_range-label">High</span>
            <strong>{Math.round(info.tempMax)}&deg;C</strong>
          </div>
          <div>
            <span className="weather-card_range-label">Pressure</span>
            <strong>{info.pressure} hPa</strong>
          </div>
        </div>

        <div className="weather-card_metrics">
          {metrics.map((metric) => (
            <div className="weather-card_metric" key={metric.label}>
              <span className="weather-card_metric-icon">{metric.icon}</span>
              <div>
                <p>{metric.label}</p>
                <strong>{metric.value}</strong>
              </div>
            </div>
          ))}
        </div>

        <div className="weather-card_footer">
          <div>
            <span>Sunrise</span>
            <strong>{formatLocalTime(info.sunrise, info.timezone)}</strong>
          </div>
          <div>
            <span>Sunset</span>
            <strong>{formatLocalTime(info.sunset, info.timezone)}</strong>
          </div>
        </div>
      </article>
    </section>
  );
}
