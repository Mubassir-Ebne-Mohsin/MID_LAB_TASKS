let img=[
"c:\Users\mubas\Downloads\pexels-pixabay-417173.jpg",
"c:\Users\mubas\Downloads\pexels-pixabay-417173.jpg",
"c:\Users\mubas\Downloads\images (8).jpeg"];


let i = 0;

let sliderIm = document.getElementById("sliderImage");
sliderImage.src = img[i];

document.getElementById("nextBtn").addEventListener("click", function () {
    i++;
    if (i >= img.length) {
        index = 0;      
    }
    sliderImage.src = img[i];
});

document.getElementById("prevBtn").addEventListener("click", function () {
    i--;
    if (i < 0) {
        i = img.length - 1; 
    }
    sliderImage.src = img[i];
});

setInterval(function () {
    i++;
    if (i >= img.length) {
        index = 0;
    }
    sliderImage.src = img[i];
}, 2500);