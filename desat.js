const grayscale = ["", "grayscale"];
document.documentElement.className = localStorage.getItem("grayscale");
document.getElementById("desaturate").addEventListener("click", setGrayscale);
function setGrayscale() {
 localStorage.setItem("grayscale", grayscale[(grayscale.indexOf(localStorage.getItem("grayscale")) + 1) % grayscale.length] );
  document.documentElement.className = localStorage.getItem("grayscale");
}

const option = document.querySelectorAll(".option");
for (i = 0;i < option.length;i++) {
option[i].addEventListener("click", function() {
let number = this.name;
 localStorage.setItem("grayscale", number);
 document.documentElement.className = localStorage.getItem("grayscale");
 setTimeOut(gotoMain, 500);
})
}
gotoMain() {
window.location.href = "https://popcorncat2013.github.io/popcornpanther7";
}
