let clickSoundEffect = new Audio('/audio/popSound.mp3');
let apps = document.querySelectorAll(".app");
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