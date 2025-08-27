import "./css/styles.css";
import "./css/reset.css";
import processRequest from "./js/processRequest.js";

(function () {
  const searchBtn = document.querySelector(".searchBtn");
  searchBtn.addEventListener("click", processRequest);
})();
