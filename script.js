let dogBtn = document.getElementById("dogBtn");
let clapBtn = document.getElementById("clapBtn");
let popBtn = document.getElementById("popBtn");
let laughBtn = document.getElementById("laughBtn");

let dogSound = new Audio("dog.mp3");
let clapSound = new Audio("clap.mp3");
let popSound = new Audio("pop.mp3");
let laughSound = new Audio("laugh.mp3");

function toggle(sound) {
    if (sound.paused) {
        sound.currentTime = 0;
        sound.play();
    } else {
        sound.pause();
        sound.currentTime = 0;
    }
}

dogBtn.addEventListener("click", function() {
    toggle(dogSound);
});

popBtn.addEventListener("click", function() {
    toggle(popSound);
});

clapBtn.addEventListener("click", function() {
    toggle(clapSound);
});

laughBtn.addEventListener("click", function() {
    toggle(laughSound);
});
