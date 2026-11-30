const list = [
"angelcube.svg",
"bluegobo.svg",
"computer.svg",
"cooldash.png",
"popcorncatdifficulty.svg",
"rainbowsmiley.svg"
  ]
const stamp = document.getElementById("stamp");
let arrayN = Math.floor(Math.random() * list.length);
let src = "https://popcorncat2013.github.io/popcornpanther7/cornerimg/" + list[arrayN];
stamp.src = src;

stamp.addEventListener("click", newImage);

function newImage() {
arrayN = Math.floor(Math.random() * list.length);
src = "https://popcorncat2013.github.io/popcornpanther7/cornerimg/" + list[arrayN];
stamp.src = src;
}
