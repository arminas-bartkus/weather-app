export default function convertTemp(dataObject) {
  const convertTempBtn = document.querySelector(".convertTemp");

  if (convertTempBtn.innerText === "°F") {
    convertTempBtn.innerText = "°C";
    dataObject.actualTemp = (dataObject.actualTemp - 32) / 1.8;
    dataObject.feelsLike = (dataObject.feelsLike - 32) / 1.8;
  } else {
    convertTempBtn.innerText = "°F";
    dataObject.actualTemp = dataObject.actualTemp * 1.8 + 32;
    dataObject.feelsLike = dataObject.feelsLike * 1.8 + 32;
  }
  return { dataObject };
}
