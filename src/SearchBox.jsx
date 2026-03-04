import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./SearchBox.css";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {
  let [city, setCity] = useState("");
  let [error, setError] = useState(false);
  const API_URL = "http://api.openweathermap.org/data/2.5/weather";
  const API_KEY = import.meta.env.VITE_API_KEY;

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`,
      );
      let jsonResponse = await response.json();
      console.log(jsonResponse);

      let result = {
        city: jsonResponse.name,
        temperature: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        windSpeed: jsonResponse.wind.speed,
        feelsLike: jsonResponse.main.feels_like,
      };
      console.log(result);
      return result;
    } catch (err) {
      throw err;
    }
  };
  let handleChange = (event) => {
    setCity(event.target.value);
  };
  let handleSubmit = async (event) => {
    event.preventDefault();
    try {
      let newinfo = await getWeatherInfo();
      updateInfo(newinfo);
      setError(false);
      setCity("");
    } catch (err) {
      setError(true);

      setCity("");

      updateInfo({
        city: "",
        temperature: "",
        tempMin: "",
        tempMax: "",
        humidity: "",
        windSpeed: "",
        feelsLike: "",
      });
      console.log("Error fetching weather data:", err);
    }
  };

  return (
    <div className="SearchBox">
      <form onSubmit={handleSubmit}>
        <TextField
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br></br>
        <br></br>
        <Button variant="contained" type="submit">
          Search
        </Button>
        {error && (
          <p style={{ color: "red" }}>Error fetching data. Please try again!</p>
        )}
      </form>
    </div>
  );
}
