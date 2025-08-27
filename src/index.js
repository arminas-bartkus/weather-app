import "./css/styles.css";
import "./css/reset.css";

(function () {
  const searchBox = document.querySelector("#citySearchInput");
  const searchBtn = document.querySelector(".searchBtn");

  searchBtn.addEventListener("click", function () {
    let searchTerm = searchBox.value;
    let visualCrossingAPIUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchTerm}?unitGroup=us&key=EMLHGHCJE4AXP95QR7UM5FYNE&contentType=json`;
    fetch(visualCrossingAPIUrl, {mode: "cors"})

    .then(function(response) {

        if (!response.ok) {
            let error = new Error ("HTTP Status Code: " + response.status);
            error.response = response;
            error.status = response.status
            throw error
        }
        return response.json();
    })
    .then(function(response) {
        console.log(response.description);
    })
    .catch((error) => {
        console.error(error.message);
    });
});





})();
