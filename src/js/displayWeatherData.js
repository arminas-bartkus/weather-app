import convertTemp from "./convertTemp.js";
import sunnyCloud from "../icons/sun-cloud.svg";
import rain from "../icons/rain.svg";
import snow from "../icons/snow.svg";
import sun from "../icons/sun.svg";
import thunder from "../icons/thunder.svg";

export default function (dataObject) {
  const displayDiv = document.querySelector(".displayDiv");
  const convertTempBtn = document.querySelector(".convertTemp");

  const weatherDescriptionDiv = document.createElement("div");
  const currentConditionsDiv = document.createElement("div");
  const actualTempDiv = document.createElement("div");
  const feelsLikeDiv = document.createElement("div");
  const humidityDiv = document.createElement("div");
  const resolvedLocationDiv = document.createElement("div");
  const sunriseTimeDiv = document.createElement("div");
  const sunsetTimeDiv = document.createElement("div");
  const iconImg = document.createElement("img");

  weatherDescriptionDiv.innerText = dataObject.weatherDescription;
  currentConditionsDiv.innerText = dataObject.currentConditions;
  actualTempDiv.innerText = `${dataObject.actualTemp}°F`;
  feelsLikeDiv.innerText = `${dataObject.feelsLike}°F`;
  humidityDiv.innerText = `${dataObject.humidity}%`;
  resolvedLocationDiv.innerText = `In ${dataObject.resolvedLocation} right now`;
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

  displayDiv.appendChild(weatherDescriptionDiv);
  displayDiv.appendChild(currentConditionsDiv);
  displayDiv.appendChild(actualTempDiv);
  displayDiv.appendChild(feelsLikeDiv);
  displayDiv.appendChild(humidityDiv);
  displayDiv.appendChild(resolvedLocationDiv);
  displayDiv.appendChild(sunriseTimeDiv);
  displayDiv.appendChild(sunsetTimeDiv);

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
  }

  displayDiv.appendChild(iconImg);

  convertTempBtn.addEventListener("click", function () {
    convertTemp(dataObject);
    if (convertTempBtn.innerText === "°F") {
      actualTempDiv.innerText = `${dataObject.actualTemp}°F`;
      feelsLikeDiv.innerText = `${dataObject.feelsLike}°F`;
    } else {
      actualTempDiv.innerText = `${dataObject.actualTemp}°C`;
      feelsLikeDiv.innerText = `${dataObject.feelsLike}°C`;
    }
  });
}
