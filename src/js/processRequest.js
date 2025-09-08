import clearRender from "./clearRender.js";
import processReceivedData from "./processReceivedData.js";
import loadingGif from "../icons/loading.gif";
export default async function () {
  const gifImgHolder = document.querySelector(".gifImg");

  clearRender();
  gifImgHolder.src = loadingGif;
  const searchBox = document.querySelector("#citySearchInput");
  const searchTerm = searchBox.value;
  const visualCrossingAPIUrl = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchTerm}?unitGroup=us&key=EMLHGHCJE4AXP95QR7UM5FYNE&contentType=json`;
  try {
    let response = await fetch(visualCrossingAPIUrl);
    if (!response.ok) {
      gifImgHolder.src = "";
      throw new Error(`City not found/Bad Request (Status ${response.status})`);
    }
    let weatherData = await response.json();
    gifImgHolder.src = "";
    processReceivedData(weatherData);
  } catch (error) {
    console.error(error.message);
  };
};
