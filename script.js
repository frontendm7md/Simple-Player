

setInterval(function() {
    let audio = document.getElementById("audio");
    let progress = document.querySelector(".progress .value");
    let perc = audio.currentTime * 100 / audio.duration;
    let image = document.querySelector("#play-btn");

    progress.style.width = perc + "%";
    if (progress.style.width >= "99%") {
        progress.style.borderTopLeftRadius = "15px";
        progress.style.borderBottomLeftRadius = "15px";
    }
    else {
        progress.style.borderTopLeftRadius = "0px";
        progress.style.borderBottomLeftRadius = "0px";
    }

    if (progress.style.width == "100%") {
        progress.style.width = "0%"
        image.src = "play.png"
        audio.currentTime = 0
    }
}, 100);

document.getElementById("play-btn").onclick = function() {
    let audio = document.getElementById("audio");
    let image = document.querySelector("#play-btn");
    if(audio.paused) {
        audio.play();
        image.src = "pause.png";
    }
    else {
        audio.pause();
        image.src = "play.png"
    }
}

document.getElementById("prev-btn").onclick = function() {
    let audio = document.getElementById("audio");
    audio.currentTime -= 5;
}

document.getElementById("next-btn").onclick = function() {
    let audio = document.getElementById("audio");
    audio.currentTime += 5;
}

document.getElementById("speed").onclick = function() {
    let speed = document.querySelector(".speed")
    if (speed.style.display == "none") {
        speed.style.display = "flex"
    }
    else {
        speed.style.display = "none"
    }
}

document.getElementById("0.25").onclick = function() {
    let audio = document.getElementById("audio");
    let speed = document.querySelector(".speed")
    audio.playbackRate = 0.25
    speed.style.display = "none"
}
document.getElementById("0.5").onclick = function() {
    let audio = document.getElementById("audio");
    let speed = document.querySelector(".speed")
    audio.playbackRate = 0.5
    speed.style.display = "none"
}
document.getElementById("normal").onclick = function() {
    let audio = document.getElementById("audio");
    let speed = document.querySelector(".speed")
    audio.playbackRate = 1
    speed.style.display = "none"
}
document.getElementById("1.5").onclick = function() {
    let audio = document.getElementById("audio");
    let speed = document.querySelector(".speed")
    audio.playbackRate = 1.5
    speed.style.display = "none"
}
document.getElementById("2").onclick = function() {
    let audio = document.getElementById("audio");
    let speed = document.querySelector(".speed")
    audio.playbackRate = 2
    speed.style.display = "none"
}

document.getElementById("reset").onclick = function() {
    let audio = document.getElementById("audio");
    audio.currentTime = 0
}

