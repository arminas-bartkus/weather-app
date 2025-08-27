import "./css/styles.css";
import "./css/reset.css";

(function () {
  const searchBox = document.querySelector("#citySearchInput");
  const searchBtn = document.querySelector(".searchBtn");

  searchBtn.addEventListener("click", function () {
    // should be on fetch function (edit event listener)

    let searchTerm = searchBox.value;
    let visualCrossingAPIUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchTerm}?unitGroup=us&key=EMLHGHCJE4AXP95QR7UM5FYNE&contentType=json`;
    fetch(visualCrossingAPIUrl, { mode: "cors" })
      .then(function (response) {
        if (!response.ok) {
          let error = new Error("HTTP Status Code: " + response.status);
          error.response = response;
          error.status = response.status;
          throw error;
        }
        return response.json();
      })
      .then(function (response) {
        // should be its own function called
        const weatherDescription = response.description;
        const currentConditions = response.currentConditions.conditions;
        const actualTemp = response.currentConditions.temp;
        const feelsLike = response.currentConditions.feelslike;
        const humidity = response.currentConditions.humidity;
        const resolvedLocation = response.resolvedAddress;
        const sunriseTime = response.currentConditions.sunrise;
        const sunsetTime = response.currentConditions.sunset;
        console.log(response);
      })
      .catch((error) => {
        console.error(error.message);
      });
  });
})();
