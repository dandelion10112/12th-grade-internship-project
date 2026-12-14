const canvas = document.getElementById("canvas");
canvas.width = window.innerWidth / 2.5;
canvas.height = window.innerWidth / 3;
let context = canvas.getContext("2d");
context.fillStyle = "white";
context.fillRect(0,0, canvas.width, canvas.height);
let drawColor = "black";
let drawSize = document.getElementById("brushSize").value;
let isDrawing = false;
let colorPicker = document.getElementById("colorPicker");
let brushEls = document.querySelectorAll("#brushSize, #textBrushSize");
let colors = document.querySelectorAll(".color");
let saveBtn = document.getElementById("saveBtn");
let eraserBtn = document.getElementById("eraser");
let brushBtn = document.getElementById("brush");
let resizeWindow = document.getElementById("resizeWindow");
let resizeCanvasBtn = document.getElementById("resizeCanvasBtn");
let resizeWidth = document.getElementById("resizeWidth");
let resizeHeight = document.getElementById("resizeHeight");
let confirmResizeBtn = document.getElementById("confirmResize");
let cancelResizeBtn = document.getElementById("cancelResize");

let brSizeP = document.getElementById("brSizeP");
let brushSize = document.getElementById("brushSize");
let sizeMinus = document.getElementById("sizeMinus");
let sizePlus = document.getElementById("sizePlus");
let textBrushSize = document.getElementById("textBrushSize");
let prevSize;
brushSize.value = 2;
let isErasing = false;
function setTool(tool) {
    if (tool === "eraser") {
        context.clearRect(canvas.offsetX, canvas.offsetY, 20, 20);
    }
    else{
        
    }
}
function setSizeP() {
    brSizeP.textContent = brushSize.value;
    textBrushSize.value = brushSize.value;
    prevSize = brushSize.value;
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
brushSize.addEventListener("input", function() {
    setSizeP();
});
canvas.addEventListener("touchstart", start, false);
canvas.addEventListener("touchmove", draw, false);
canvas.addEventListener("mousedown", start, false);
canvas.addEventListener("mousemove", draw, false);
canvas.addEventListener("touchend", stop, false);
canvas.addEventListener("mouseup", stop, false);
canvas.addEventListener("mouseout", stop, false);

colors.forEach((color) => {
    color.addEventListener("click", function() {
        changeColor(this);
    })
});
sizeMinus.addEventListener("click", function() {
    drawSize  = brushSize.value;
});
sizePlus.addEventListener("click", function() {
    drawSize = brushSize.value;
});
colorPicker.addEventListener("input", function() {
    drawColor = colorPicker.value;
});
brushEls.forEach((el) => {
    el.addEventListener("input", function() {
        drawSize = el.value;
    });
});
function start(event) {
    isDrawing = true;
    context.beginPath();
    context.moveTo(event.clientX - canvas.offsetLeft,
                   event.clientY - canvas.offsetTop);
    event.preventDefault();
} 
function draw(event) {
    if (isDrawing) {
        if (isErasing) {
            context.clearRect(canvas.offsetX, canvas.offsetY, 20, 20);
        } else {
            
        }
        context.lineTo(event.clientX - canvas.offsetLeft,
                       event.clientY - canvas.offsetTop);
        context.strokeStyle = drawColor;
        context.lineWidth = drawSize;
        context.lineCap = "round";
        context.lineJoin = "round";
        context.stroke();
    }
}
function stop(event) {
    if (isDrawing) {
        context.stroke();
        context.closePath();
        isDrawing = false;
    }
    event.preventDefault();
}
function changeColor(el) {
    let styles = window.getComputedStyle(el);
    drawColor = styles.backgroundColor;
    colors.forEach((color)=> {
        color.classList.remove("activeColor");
    });
    el.classList.add("activeColor");
}
saveBtn.addEventListener("click", function() {
    saveCanvas(canvas, 'drawing.png');
});
function saveCanvas(canvas, filename = 'canvas-image.png') {
    canvas.toBlob((blob) => {
        if (!blob) {
            return;
        }
        let url = URL.createObjectURL(blob);
        let link = document.createElement("a");
        link.href = url;
        link.download = filename;
        link.click();
        URL.revokeObjectURL(url);
    }, 'image/png');
}
eraserBtn.addEventListener("click", function() {
    context.globalcompositeOperation = 'destination-out';
});
brushBtn.addEventListener("click", function() {
    context.globalcompositeOperation = 'source-over';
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
    context.fillStyle = "white";
    context.fillRect(0,0, canvas.width, canvas.height);
    resizeWindow.style.display = "none";
});
cancelResizeBtn.addEventListener("click", function() {
    resizeWindow.style.display = "none";
});
