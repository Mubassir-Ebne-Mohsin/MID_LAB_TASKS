
let darkMode = false;
let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    if (darkMode === false) {
        document.body.style.background = "#222";
        document.body.style.color = "white";
        themeBtn.innerText = "Switch to Light Mode";
        darkMode = true;
    } else {
        document.body.style.background = "white";
        document.body.style.color = "black";
        themeBtn.innerText = "Switch to Dark Mode";
        darkMode = false;
    }
});



let hour = new Date().getHours();
let greetingText = "";

if (hour < 12) {
    greetingText = "Good Morning!";
} else if (hour < 17) {
    greetingText = "Good Afternoon!";
} else {
    greetingText = "Good Evening!";
}

document.getElementById("greeting").innerText = greetingText;



let aboutSec = document.getElementById("aboutSection");
let projSec = document.getElementById("projectsSection");
let contactSec = document.getElementById("contactSection");

document.getElementById("aboutBtn").addEventListener("click", function () {
    aboutSec.style.display = "block";
    projSec.style.display = "none";
    contactSec.style.display = "none";
});

document.getElementById("projectsBtn").addEventListener("click", function () {
    aboutSec.style.display = "none";
    projSec.style.display = "block";
    contactSec.style.display = "none";
});

document.getElementById("contactBtn").addEventListener("click", function () {
    aboutSec.style.display = "none";
    projSec.style.display = "none";
    contactSec.style.display = "block";
});



document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    if (name === "") {
        document.getElementById("nameError").innerText = "Name cannot be empty.";
        valid = false;
    } else {
        document.getElementById("nameError").innerText = "";
    }

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerText = "Enter a valid email.";
        valid = false;
    } else {
        document.getElementById("emailError").innerText = "";
    }

    if (message.length < 10) {
        document.getElementById("messageError").innerText = "Message must be at least 10 characters.";
        valid = false;
    } else {
        document.getElementById("messageError").innerText = "";
    }

    if (valid) {
        alert("Message Sent Successfully!");
        document.getElementById("contactForm").reset();
    }
});
