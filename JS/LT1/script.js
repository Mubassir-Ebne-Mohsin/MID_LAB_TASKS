document.getElementById("regForm").addEventListener("submit", function (e) {

    e.preventDefault(); 

    let valid = true;

    let fullName = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let phone = document.getElementById("phone").value.trim();

    let nameErr= document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passError").innerText = "";
    document.getElementById("confirmPassError").innerText = "";
    document.getElementById("phoneError").innerText = "";
    document.getElementById("successMessage").innerText = "";

    if (fullName === "") {
        nameErr.innerText = "Full name is required.";
        valid = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerText = "Invalid email format.";
        valid = false;
    }

    if (password.length < 6) {
        document.getElementById("passError").innerText = "Password must be at least 6 characters.";
        valid = false;
    }

    if (password !== confirmPassword) {
        document.getElementById("confirmPassError").innerText = "Passwords do not match.";
        valid = false;
    }

    if (isNaN(phone) || phone === "") {
        document.getElementById("phoneError").innerText = "Phone must contain digits only.";
        valid = false;
    }

    if (valid) {
        document.getElementById("successMessage").innerText = "Registration Successful!";
    }
});
