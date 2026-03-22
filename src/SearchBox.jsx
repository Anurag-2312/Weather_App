import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import "./SearchBox.css";

const API_URL = "https://api.openweathermap.org/data/2.5/weather";
const API_KEY =
  import.meta.env.VITE_WEATHER_API_KEY ?? import.meta.env.VITE_API_KEY;

function formatWeatherData(jsonResponse) {
  const weatherEntry = jsonResponse.weather?.[0] ?? {};
  const currentTimestamp = jsonResponse.dt ?? Math.floor(Date.now() / 1000);
  const sunrise = jsonResponse.sys?.sunrise ?? currentTimestamp;
  const sunset = jsonResponse.sys?.sunset ?? currentTimestamp;

  return {
    city: jsonResponse.name,
    country: jsonResponse.sys?.country ?? "",
    temperature: jsonResponse.main.temp,
    tempMin: jsonResponse.main.temp_min,
    tempMax: jsonResponse.main.temp_max,
    humidity: jsonResponse.main.humidity,
    windSpeed: jsonResponse.wind?.speed ?? 0,
    feelsLike: jsonResponse.main.feels_like,
    pressure: jsonResponse.main.pressure,
    visibility: jsonResponse.visibility ?? 0,
    condition: weatherEntry.main ?? "Clear",
    description: weatherEntry.description ?? "clear sky",
    icon: weatherEntry.icon ?? "01d",
    sunrise,
    sunset,
    timezone: jsonResponse.timezone ?? 0,
    isDay: currentTimestamp >= sunrise && currentTimestamp < sunset,
  };
}

export default function SearchBox({ updateInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const getWeatherInfo = async () => {
    if (!API_KEY) {
      throw new Error(
        "Add VITE_API_KEY or VITE_WEATHER_API_KEY in your .env file.",
      );
    }

    const response = await fetch(
      `${API_URL}?q=${encodeURIComponent(city.trim())}&appid=${API_KEY}&units=metric`,
    );
    const jsonResponse = await response.json();

    if (!response.ok) {
      throw new Error(jsonResponse.message || "Unable to fetch weather data.");
    }

    return formatWeatherData(jsonResponse);
  };

  const handleChange = (event) => {
    setCity(event.target.value);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const newInfo = await getWeatherInfo();
      updateInfo(newInfo);
      setError("");
      setCity("");
    } catch (err) {
      setError(err.message || "Error fetching data. Please try again!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="search-box">
      <div className="search-box_copy">
        <p className="search-box_eyebrow">Search forecast</p>
        <h2 className="search-box_title">Find the weather anywhere.</h2>
        <p className="search-box_text">
          Enter a city name to check the weather.
        </p>
      </div>
      <form className="search-box_form" onSubmit={handleSubmit}>
        <TextField
          className="search-box_field"
          label="City name"
          variant="outlined"
          required
          fullWidth
          placeholder="Delhi, Mumbai, London..."
          value={city}
          onChange={handleChange}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "18px",
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              color: "#f7fbff",
            },
            "& .MuiInputLabel-root": {
              color: "rgba(238, 244, 255, 0.74)",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(255, 255, 255, 0.18)",
            },
            "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(255, 255, 255, 0.4)",
            },
            "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
              {
                borderColor: "rgba(255, 255, 255, 0.65)",
              },
            "& .MuiInputBase-input::placeholder": {
              color: "rgba(235, 243, 255, 0.55)",
              opacity: 1,
            },
          }}
        />
        <Button
          variant="contained"
          type="submit"
          disableElevation
          disabled={isLoading}
          startIcon={
            isLoading ? (
              <CircularProgress color="inherit" size={18} />
            ) : (
              <SearchRoundedIcon />
            )
          }
          sx={{
            minHeight: "52px",
            borderRadius: "18px",
            background:
              "linear-gradient(135deg, rgba(255, 196, 77, 0.95), rgba(255, 126, 95, 0.92))",
            color: "#122033",
            fontWeight: 700,
            textTransform: "none",
            boxShadow: "0 18px 36px rgba(255, 135, 82, 0.3)",
            "&:hover": {
              background:
                "linear-gradient(135deg, rgba(255, 209, 92, 1), rgba(255, 146, 100, 0.98))",
            },
          }}
        >
          {isLoading ? "Fetching forecast..." : "Search weather"}
        </Button>
        {error && <p className="search-box_error">{error}</p>}
        <div className="search-box_tips">
          <span>Try major city names for the quickest results.</span>
        </div>
      </form>
    </section>
  );
}
