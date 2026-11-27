const form = document.getElementById("registerForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;


    // Clear previous message
    message.className = "message";
    message.textContent = "";


    // Check name
    if (name === "") {

        message.className = "message error";
        message.textContent = "Please enter your name.";

        return;
    }


    // Check email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        message.className = "message error";
        message.textContent = "Please enter a valid email address.";

        return;
    }


    // Check password
    if (password.length < 6) {

        message.className = "message error";
        message.textContent =
            "Password must be at least 6 characters.";

        return;
    }


    // Check confirm password
    if (password !== confirmPassword) {

        message.className = "message error";
        message.textContent =
            "Passwords do not match.";

        return;
    }


    // Check terms
    if (!terms) {

        message.className = "message error";
        message.textContent =
            "Please accept the terms and conditions.";

        return;
    }


    // Registration successful
    message.className = "message success";
    message.textContent =
        "Account created successfully!";


    // Redirect to home page
    setTimeout(function () {

        window.location.href = "home.html";

    }, 1000);

});