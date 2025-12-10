let fontSize = 16;  
let para = document.getElementById("textPara");

document.getElementById("bgBtn").addEventListener("click", function () {
    para.style.backgroundColor = "lightblue";
});

document.getElementById("fontBtn").addEventListener("click", function () {
    fontSize += 2;
    para.style.fontSize = fontSize + "px";
});

document.getElementById("centerBtn").addEventListener("click", function () {
    para.style.textAlign = "center";
});

document.getElementById("resetBtn").addEventListener("click", function () {
    fontSize = 16;
    para.style.backgroundColor = "";
    para.style.fontSize = fontSize + "px";
    para.style.textAlign = "left";
});
