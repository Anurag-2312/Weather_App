# Weather App

A responsive weather app built with React, Vite, and Material UI that lets users search for any city and view current weather details in a polished, condition-based interface.

## Features

- Search weather by city name
- Shows temperature, min/max temperature, feels like, humidity, wind speed, pressure, and visibility
- Displays sunrise and sunset time
- Uses OpenWeather condition icons
- Adapts the UI for clear, cloudy, rainy, winter-like, and night conditions
- Custom glassmorphism-style weather card and background

## Tech Stack

- React
- Vite
- Material UI
- OpenWeather API
- CSS

## Getting Started

1. Clone the repository

```bash
git clone https://github.com/Anurag-2312/Weather_App.git
cd Weather_App
```

2. Install dependencies

```bash
npm install
```

3. Create a `.env` file in the project root and add your OpenWeather API key

```env
VITE_API_KEY=your_api_key_here
```

You can also use:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

4. Start the development server

```bash
npm run dev
```

## Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
src/
  App.jsx
  WeatherApp.jsx
  WeatherApp.css
  SearchBox.jsx
  SearchBox.css
  infoBox.jsx
  infoBox.css
  index.css
  main.jsx
public/
  cloud-favicon.svg
```

## API Used

This project uses the OpenWeather Current Weather API:

```text
https://api.openweathermap.org/data/2.5/weather
```

## Notes

- The app expects a valid OpenWeather API key.
- City search works best with major city names.

## License

This project is for learning and personal use.
