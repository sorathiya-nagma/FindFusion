const forgotForm =
    document.getElementById("forgotForm");

const emailInput =
    document.getElementById("email");

const message =
    document.getElementById("message");


/* =========================
   FORGOT PASSWORD FORM
========================= */

forgotForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const email =
        emailInput.value.trim();


    /* Clear previous message */

    message.className = "message";

    message.textContent = "";


    /* Empty email */

    if (email === "") {

        showError(
            "Please enter your email address."
        );

        return;
    }


    /* Email validation */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {

        showError(
            "Please enter a valid email address."
        );

        return;
    }


    /* Success */

    message.className =
        "message success";

    message.textContent =
        "If an account exists for this email, password reset instructions will be sent.";

});


/* =========================
   ERROR MESSAGE
========================= */

function showError(text) {

    message.className =
        "message error";

    message.textContent =
        text;

}