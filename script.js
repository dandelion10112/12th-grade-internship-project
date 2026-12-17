let clickSoundEffect = new Audio('./audio/popSound.mp3');
let apps = document.querySelectorAll(".app");
let startBtn = document.getElementById("startBtn");
let startDropUp = document.getElementById("startDropUp");
let paintProgramBtn = document.getElementById("paintProgram");

paintProgramBtn.addEventListener("click", function() {
    startDropUp.style.display = "none";
    let paintWindow = document.createElement("div");
    //paintWindow.classList.add("window");
    paintWindow.classList.add("paintWindow");
    let paintClose = document.createElement("button");
    paintClose.textContent = "X";
    paintClose.classList.add("close");
    let paintIframe = document.createElement("iframe");
    paintIframe.src = "./drawingappredo/index.html";
    paintIframe.classList.add("paintIframe");
    document.body.appendChild(paintWindow);
    paintWindow.appendChild(paintClose);
    paintWindow.appendChild(paintIframe);
    paintClose.addEventListener("click", function() {
        paintWindow.remove();
    });
});

startBtn.addEventListener("click",function() {
    if (startDropUp.style.display === "none") {
        //startDropUp.classList.remove("hidden");
        startDropUp.style.display = "block";
    } else {
        //startDropUp.classList.add("hidden");
        startDropUp.style.display = "none";
    }
});
apps.forEach((app) => {
    app.addEventListener("click", function() {
        clickSoundEffect.currentTime = 0;
        clickSoundEffect.play();
    });
});


let windows = document.querySelectorAll(".window");
windows.forEach((window) => {
    
});

function dragElement(element){
    var initialX = 0, initialY = 0, currentX = 0, currentY = 0;
    if (element.querySelector(".windowBar")) {
        element.querySelector(".windowBar").onmousedown = startDragging;
        element.querySelector(".windowBar").style.display = "none";
    }
}
