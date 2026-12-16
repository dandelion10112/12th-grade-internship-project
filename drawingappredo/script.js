const canvas = document.getElementById("canvas");
const canvasBg = document.getElementById("background");
canvas.width = window.innerWidth / 2.5;
canvas.height = window.innerWidth / 3;
canvasBg.width = canvas.width;
canvasBg.height = canvas.height;
let ctxBg = canvasBg.getContext("2d");
ctxBg.fillStyle = "white";
ctxBg.fillRect(0,0, canvasBg.width, canvasBg.height);
let ctx = canvas.getContext("2d");
let canvasDiv = document.getElementById("canvasDiv");
canvasDiv.width = canvas.width;
canvasDiv.height = canvas.height;
//ctx.fillStyle = "white";
//ctx.fillRect(0,0, canvas.width, canvas.height);
let drawColor = "black";
drawColor
let drawSize = document.getElementById("brushSize").value;
let isDrawing = false;
let isErasing = false;
let colorPicker = document.getElementById("colorPicker");
let brushEls = document.querySelectorAll("#brushSize, #textBrushSize");
let colors = document.querySelectorAll(".color");
let saveBtn = document.getElementById("saveBtn");
let eraserBtn = document.getElementById("eraser");
let resizeWindow = document.getElementById("resizeWindow");
let resizeCanvasBtn = document.getElementById("resizeCanvasBtn");
let resizeWidth = document.getElementById("resizeWidth");
let resizeHeight = document.getElementById("resizeHeight");
let confirmResizeBtn = document.getElementById("confirmResize");
let cancelResizeBtn = document.getElementById("cancelResize");
let clearCanvasBtn = document.getElementById("clearCanvasBtn");
let canvasColorPicker = document.getElementById("canvasColorPicker");
let bgTransparentBtn = document.getElementById("bgTransparentBtn");

let brSizeP = document.getElementById("brSizeP");
let brushSize = document.getElementById("brushSize");
let sizeMinus = document.getElementById("sizeMinus");
let sizePlus = document.getElementById("sizePlus");
let textBrushSize = document.getElementById("textBrushSize");
let prevSize;
brushSize.value = 2;
let eraserSize = drawSize * 2;

canvasColorPicker.addEventListener("input", function() {
    ctxBg.fillStyle = canvasColorPicker.value;
    ctxBg.fillRect(0,0, canvasBg.width, canvasBg.height);
});

function setSizeP() {
    drawSize = brushSize.value;
    brSizeP.textContent = brushSize.value;
    textBrushSize.value = brushSize.value;
    prevSize = brushSize.value;
    eraserSize = drawSize * 2;
}
sizeMinus.addEventListener("click", function() {
    brushSize.stepDown();
    setSizeP();
});
sizePlus.addEventListener("click", function() {
    brushSize.stepUp();
    setSizeP();
});
textBrushSize.addEventListener("input", function() {
    if (textBrushSize.value === " " || isNaN(textBrushSize.value)) {
        textBrushSize.value = prevSize;
        brushSize.value = textBrushSize.value;
        
    } else if (textBrushSize.value === "") {
        return;
    }else {
        brushSize.value = textBrushSize.value;
        setSizeP();
    }
});
colorPicker.addEventListener("input", function() {
    drawColor = colorPicker.value;
});
brushSize.addEventListener("input", function() {
    setSizeP();
});
colors.forEach((color) => {
    color.addEventListener("click", function() {
        changeColor(this);
    })
});
function changeColor(el) {
    let styles = window.getComputedStyle(el);
    drawColor = styles.backgroundColor;
    colors.forEach((color)=> {
        color.classList.remove("activeColor");
    });
    el.classList.add("activeColor");
}
eraserBtn.addEventListener('click', (e) => {
    isErasing = !isErasing;
})

canvas.addEventListener('mouseout', (e) => {
    isDrawing = false;
})
canvas.addEventListener('mousedown', (e) => {
    isDrawing = true;
    ctx.beginPath();
    ctx.strokeStyle = drawColor;
        ctx.lineWidth = drawSize;
    ctx.moveTo(e.offsetX, e.offsetY);
    //console.log(brushSize);
    //console.log(eraserSize);
});
let mousePosP = document.getElementById("mousePos");
canvas.addEventListener('mousemove', (e) => {
    mousePosP.textContent = e.clientX + " X " + e.clientY;
    if (isDrawing) {
        if (isErasing) {
            const rect = canvas.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            ctx.clearRect(mouseX - (eraserSize /2), mouseY - (eraserSize / 2), eraserSize, eraserSize);
        } else {
            ctx.lineCap = "round";
        ctx.lineJoin = "round";
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();
            //ctx.globalAlpha = 0.4;
        }
    }
});
canvas.addEventListener('mouseup', function(e) {
    isDrawing = false;
});
resizeCanvasBtn.addEventListener("click", function() {
    resizeWidth.value = "";
    resizeHeight.value = "";
    resizeWindow.style.display = "inline";
    resizeWidth.placeholder = window.innerWidth / 2.5;
    resizeHeight.placeholder = window.innerWidth / 3;
});
resizeWidth.addEventListener("input", function() {
    if (resizeWidth != "" && resizeWidth.hasAttribute('max') && Number(resizeWidth.value) > resizeWidth.max) {
        resizeWidth.value = resizeWidth.max;
    } else if (resizeWidth != "" && resizeWidth.hasAttribute('min') && Number(resizeWidth.value) < resizeWidth.min) {
    }
});
resizeHeight.addEventListener("input", function() {
    if (resizeHeight != "" && resizeHeight.hasAttribute('max') && Number(resizeHeight.value) > resizeWidth.max) {
        resizeHeight.value = resizeHeight.max;
    }
});
confirmResizeBtn.addEventListener("click", function() {
    if (resizeHeight.value === "") {
        resizeHeight.value = canvas.height;
    }
    if (resizeWidth.value === "") {
        resizeWidth.value = canvas.width;
        
    }
    canvas.width = resizeWidth.value;
    canvas.height = resizeHeight.value;
    canvasBg.width = resizeWidth.value;
    canvasBg.height = resizeHeight.value;
    ctx.fillStyle = "transparent";
    ctx.fillRect(0,0, canvas.width, canvas.height);
    ctxBg.fillStyle = canvasColorPicker.value;
    ctxBg.fillRect(0,0, canvasBg.width, canvasBg.height);
    resizeWindow.style.display = "none";
});
cancelResizeBtn.addEventListener("click", function() {
    resizeWindow.style.display = "none";
});
clearCanvasBtn.addEventListener("click", function() {
    ctx.clearRect(0,0, canvas.width, canvas.height);
    //ctx.fillRect(0,0, canvas.width, canvas.height);
});
bgTransparentBtn.addEventListener("click", function() {
    ctxBg.clearRect(0,0, canvas.width, canvas.height);
});