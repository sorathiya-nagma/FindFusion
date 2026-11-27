javascript
document.addEventListener("DOMContentLoaded", function () {

    const loginForm = document.getElementById("loginForm");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const passwordToggle = document.getElementById("passwordToggle");

    // =========================
    // SHOW / HIDE PASSWORD
    // =========================

    if (passwordToggle && password) {
        passwordToggle.addEventListener("click", function () {

            if (password.type === "password") {
                password.type = "text";
                passwordToggle.classList.add("showing");
            } else {
                password.type = "password";
                passwordToggle.classList.remove("showing");
            }

        });
    }


    // =========================
    // LOGIN FORM VALIDATION
    // =========================

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            if (username.value.trim() === "") {
                event.preventDefault();
                alert("Please enter your username.");
                username.focus();
                return;
            }

            if (password.value === "") {
                event.preventDefault();
                alert("Please enter your password.");
                password.focus();
                return;
            }

            // IMPORTANT:
            // Do NOT use event.preventDefault()
            // when the fields are valid.
            //
            // Django will receive the POST request.
        });

    }

});

