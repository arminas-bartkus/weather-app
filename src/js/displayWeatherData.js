import convertTemp from "./convertTemp.js";
import sunnyCloud from "../icons/sun-cloud.svg";
import rain from "../icons/rain.svg";
import snow from "../icons/snow.svg";
import sun from "../icons/sun.svg";
import thunder from "../icons/thunder.svg";

export default function (dataObject) {
  const displayDiv = document.querySelector(".displayDiv");
  const convertTempBtn = document.createElement("button");
  convertTempBtn.classList.add("convertTemp");
  const imgDiv = document.querySelector(".imgDiv");

  const mainDisplayDiv = document.createElement("div");
  const sunRiseSunSetDiv = document.createElement("div");
  const tempAndHumidityDiv = document.createElement("div");

  const weatherDescriptionDiv = document.createElement("div");
  const currentConditionsDiv = document.createElement("div");
  const actualTempDiv = document.createElement("div");
  const feelsLikeDiv = document.createElement("div");
  const humidityDiv = document.createElement("div");
  const resolvedLocationDiv = document.createElement("div");
  const sunriseTimeDiv = document.createElement("div");
  const sunsetTimeDiv = document.createElement("div");
  const iconImg = document.createElement("img");

  mainDisplayDiv.appendChild(resolvedLocationDiv);
  mainDisplayDiv.appendChild(currentConditionsDiv);
  mainDisplayDiv.appendChild(weatherDescriptionDiv);

  tempAndHumidityDiv.appendChild(feelsLikeDiv);
  tempAndHumidityDiv.appendChild(humidityDiv);

  sunRiseSunSetDiv.appendChild(sunriseTimeDiv);
  sunRiseSunSetDiv.appendChild(sunsetTimeDiv);

  let isFirstCycle = true;

  if (isFirstCycle) {
    convertTempBtn.innerText = "°C";
    isFirstCycle = false;
    dataObject.actualTemp = ((dataObject.actualTemp - 32) / 1.8).toFixed(1);
    dataObject.feelsLike = ((dataObject.feelsLike - 32) / 1.8).toFixed(1);
  }

  weatherDescriptionDiv.innerText = dataObject.weatherDescription;
  currentConditionsDiv.innerText = dataObject.currentConditions;
  actualTempDiv.innerText = `${dataObject.actualTemp}°C`;
  feelsLikeDiv.innerText = `Feels like ${dataObject.feelsLike}°C`;
  humidityDiv.innerText = `Humidity: ${dataObject.humidity}%`;
  resolvedLocationDiv.innerText = `In ${dataObject.resolvedLocation} right now:`;
  sunriseTimeDiv.innerText = `Sunrise: ${dataObject.sunriseTime}`;
  sunsetTimeDiv.innerText = `Sunset: ${dataObject.sunsetTime}`;

  weatherDescriptionDiv.classList.add("weatherDesc");
  currentConditionsDiv.classList.add("currentConditions");
  actualTempDiv.classList.add("actualTemp");
  feelsLikeDiv.classList.add("feelsLike");
  humidityDiv.classList.add("humidity");
  resolvedLocationDiv.classList.add("resolvedLocation");
  sunriseTimeDiv.classList.add("sunriseTime");
  sunsetTimeDiv.classList.add("sunsetTime");
  iconImg.classList.add("icon");

  mainDisplayDiv.classList.add("mainDisplayDiv");
  tempAndHumidityDiv.classList.add("tempAndHumidityDiv");
  sunRiseSunSetDiv.classList.add("sunRiseSunSetDiv");

  imgDiv.classList.add("iconImg");
  imgDiv.appendChild(iconImg);
  imgDiv.appendChild(actualTempDiv);

  imgDiv.appendChild(convertTempBtn);

  displayDiv.appendChild(mainDisplayDiv);
  displayDiv.appendChild(tempAndHumidityDiv);
  displayDiv.appendChild(sunRiseSunSetDiv);
  const icon = dataObject.icon;

  if (
    icon === "snow" ||
    icon === "snow-showers-day" ||
    icon === "snow-showers-night"
  ) {
    iconImg.src = snow;
  } else if (
    icon === "rain" ||
    icon === "fog" ||
    icon === "showers-day" ||
    icon === "showers-night"
  ) {
    iconImg.src = rain;
  } else if (
    icon === "cloudy" ||
    icon === "partly-cloudy-day" ||
    icon === "partly-cloudy-night"
  ) {
    iconImg.src = sunnyCloud;
  } else if (icon === "clear-day" || icon === "clear-night") {
    iconImg.src = sun;
  } else if (
    icon === "thunder-rain" ||
    icon === "thunder-showers-day" ||
    icon === "thunder-showers-night"
  ) {
    iconImg.src = thunder;
  };

  convertTempBtn.classList.add("convertTempBtn");

  convertTempBtn.addEventListener("click", function () {
    convertTemp(dataObject);
  });
};