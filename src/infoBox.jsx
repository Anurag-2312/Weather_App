import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./infoBox.css";

export default function InfoBox({ info }) {
  const SUMMER_URL =
    "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fHN1bW1lcnxlbnwwfHwwfHx8MA%3D%3D";
  const WINTER_URL =
    "https://plus.unsplash.com/premium_photo-1669562732451-e37bc19bf6bf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI5fHx3aW50ZXJ8ZW58MHx8MHx8fDA%3D";
  const RAINY_URL =
    "https://images.unsplash.com/photo-1433863448220-78aaa064ff47?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFpbnl8ZW58MHx8MHx8fDA%3D";
  return (
    <div className="infoBox">
      <div className="cardContainer">
        <Card sx={{ width: 450, margin: "20px auto" }}>
          <CardMedia
            sx={{ height: 180 }}
            image={
              info.humidity > 70
                ? RAINY_URL
                : info.temperature > 20
                ? SUMMER_URL
                : WINTER_URL
            }
            title="Weather Image"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}
            </Typography>
            <Typography variant="body2" color="text.secondary" component="span">
              <p>Temperature: {info.temperature}&deg;C</p>
              <p>Min Temperature: {info.tempMin} &deg;C</p>
              <p>Max Temperature: {info.tempMax} &deg;C</p>
              <p>Humidity: {info.humidity} %</p>
              <p>Wind Speed: {info.windSpeed} m/s</p>
              <p>Feels Like: {info.feelsLike} &deg;C</p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
