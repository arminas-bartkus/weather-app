import displayWeatherData from "./displayWeatherData.js";

export default function (APIweatherData) {
  const weatherDescription = APIweatherData.description;
  const currentConditions = APIweatherData.currentConditions.conditions;
  const actualTemp = APIweatherData.currentConditions.temp;
  const feelsLike = APIweatherData.currentConditions.feelslike;
  const humidity = APIweatherData.currentConditions.humidity;
  const resolvedLocation = APIweatherData.resolvedAddress;
  const sunriseTime = APIweatherData.currentConditions.sunrise;
  const sunsetTime = APIweatherData.currentConditions.sunset;
  const icon = APIweatherData.currentConditions.icon;
  
  let tempUnit = "C";

  let retrievedData = {};
  retrievedData = {
    weatherDescription,
    currentConditions,
    actualTemp,
    feelsLike,
    humidity,
    resolvedLocation,
    sunriseTime,
    sunsetTime,
    icon,
    tempUnit,
  };

  displayWeatherData(retrievedData);
}
