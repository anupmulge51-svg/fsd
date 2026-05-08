document.getElementById("btn").onclick = function () {
console.log("Button clicked!");
};
document.getElementById("img").onmouseover = function () {
this.style.border = "5px solid red";
};
document.getElementById("img").onmouseout = function () {
this.style.border = "none";
};
document.onkeydown = function (e) {
console.log("Key pressed: " + e.key);
};
