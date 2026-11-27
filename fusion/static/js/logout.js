document.addEventListener("DOMContentLoaded", function () {

    // Clear saved login information
    localStorage.removeItem("findfusionUser");
    localStorage.removeItem("isLoggedIn");

    // Clear session information
    sessionStorage.removeItem("findfusionUser");
    sessionStorage.removeItem("isLoggedIn");

});