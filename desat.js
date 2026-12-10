const grayscale = ["", "grayscale"];
document.documentElement.className = localStorage.getItem("grayscale");
document.getElementById("desaturate").addEventListener("click", setGrayscale);
function setGrayscale() {
 localStorage.setItem("grayscale", grayscale[(grayscale.indexOf(localStorage.getItem("grayscale")) + 1) % grayscale.length] );
  document.documentElement.className = localStorage.getItem("grayscale");
}
