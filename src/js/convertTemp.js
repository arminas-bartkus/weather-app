export default function convertTemp(dataObject) {
  const convertTempBtn = document.querySelector(".convertTempBtn");
  
  let actualTempDiv = document.querySelector(".actualTemp");
  let feelsLikeDiv = document.querySelector(".feelsLike");

  if (dataObject.tempUnit === "F") {
    convertTempBtn.innerText = "°C";
    dataObject.tempUnit = "C";
    dataObject.actualTemp = ((dataObject.actualTemp - 32) / 1.8).toFixed(1);
    dataObject.feelsLike = ((dataObject.feelsLike - 32) / 1.8).toFixed(1);
    actualTempDiv.innerText = `${dataObject.actualTemp}°C`;
    feelsLikeDiv.innerText = `Feels like ${dataObject.feelsLike}°C`;
  } else if (dataObject.tempUnit === "C") {
    convertTempBtn.innerText = "°F";
    dataObject.tempUnit = "F";
    dataObject.actualTemp = (dataObject.actualTemp * 1.8 + 32).toFixed(1);
    dataObject.feelsLike = (dataObject.feelsLike * 1.8 + 32).toFixed(1);
    actualTempDiv.innerText = `${dataObject.actualTemp}°F`;
    feelsLikeDiv.innerText = `Feels like ${dataObject.feelsLike}°F`;
  };
  return { dataObject };
};
