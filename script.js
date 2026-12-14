// load the sound)
var sound = new Audio("assets/adapt.mp3");
sound.preload = "auto";
sound.load();

// react delay
var delay = 150;

var wheel = document.getElementById("wheel");

var links = document.querySelectorAll(".adapt");

var turn = 0;

for (var i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function (event) {
    event.preventDefault();
    var target = this.getAttribute("href");

    var copy = sound.cloneNode();
    copy.play();

    setTimeout(function () {
      turn = turn + 45;
      wheel.style.transform = "rotate(" + turn + "deg)";
      window.location.hash = target;
    }, delay);
  });
}