export default function clearRender() {
  const displayDiv = document.querySelector(".displayDiv");
  const img = document.querySelector(".icon");
  const temp = document.querySelector(".actualTemp");

  if (displayDiv.hasChildNodes()) {
    if (img !== null && temp !== null) {
      img.remove();
      temp.remove();
    }

    while (displayDiv.hasChildNodes()) {
      displayDiv.firstChild.remove();
    }
  }
}
