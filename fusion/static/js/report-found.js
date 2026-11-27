const form = document.getElementById("foundItemForm");
const formMessage = document.getElementById("formMessage");
const imageInput = document.getElementById("itemImage");
const imagePreview = document.getElementById("imagePreview");

console.log("FindFusion report-found.js loaded successfully.");


/* =========================
   IMAGE PREVIEW
========================= */

imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        imagePreview.style.display = "none";
        imagePreview.innerHTML = "";
        return;
    }

    if (!file.type.startsWith("image/")) {

        showError("Please select a valid image.");

        this.value = "";

        imagePreview.style.display = "none";
        imagePreview.innerHTML = "";

        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        imagePreview.innerHTML = `
            <img
                src="${event.target.result}"
                alt="Found item preview"
            >
        `;

        imagePreview.style.display = "block";
    };

    reader.readAsDataURL(file);

});


/* =========================
   FORM SUBMIT
========================= */

form.addEventListener("submit", function (event) {

    event.preventDefault();


    /* =========================
       GET FORM VALUES
    ========================= */

    const itemName =
        document.getElementById("itemName").value.trim();

    const description =
        document.getElementById("description").value.trim();

    const category =
        document.getElementById("category").value.trim();

    const color =
        document.getElementById("color").value.trim();

    const location =
        document.getElementById("location").value.trim();

    const date =
        document.getElementById("date").value;

    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const message =
        document.getElementById("message").value.trim();


    /* =========================
       CLEAR OLD MESSAGE
    ========================= */

    formMessage.className = "message";
    formMessage.textContent = "";


    /* =========================
       VALIDATION
    ========================= */

    if (itemName === "") {

        showError("Please enter the found item name.");

        return;
    }


    if (description === "") {

        showError("Please describe the found item.");

        return;
    }


    if (location === "") {

        showError("Please enter where you found the item.");

        return;
    }


    if (date === "") {

        showError("Please select the date.");

        return;
    }


    if (name === "") {

        showError("Please enter your name.");

        return;
    }


    if (phone === "") {

        showError("Please enter your phone number.");

        return;
    }


    /* =========================
       EMAIL VALIDATION
    ========================= */

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        showError("Please enter a valid email address.");

        return;
    }


    /* =========================
       IMAGE VALIDATION
    ========================= */

    if (imageInput.files.length === 0) {

        showError("Please upload an image of the found item.");

        return;
    }


    /* =========================
       PREPARE FORM DATA
    ========================= */

    const formData = new FormData();

    formData.append(
        "item_name",
        itemName
    );

    formData.append(
        "description",
        description
    );

    formData.append(
        "category",
        category
    );

    formData.append(
        "color",
        color
    );

    formData.append(
        "location",
        location
    );

    formData.append(
        "date",
        date
    );

    formData.append(
        "image",
        imageInput.files[0]
    );

    formData.append(
        "contact_name",
        name
    );

    formData.append(
        "phone",
        phone
    );

    formData.append(
        "email",
        email
    );

    formData.append(
        "message",
        message
    );


    /* =========================
       GET CSRF TOKEN
    ========================= */

    const csrfToken = getCookie("csrftoken");


    /* =========================
       SUBMIT BUTTON
    ========================= */

    const submitButton =
        form.querySelector(".report-btn");

    submitButton.disabled = true;

    submitButton.textContent =
        "Submitting Report...";


    /* =========================
       SHOW SUBMITTING MESSAGE
    ========================= */

    formMessage.className =
        "message success";

    formMessage.textContent =
        "Submitting your found item report...";


    /* =========================
       SEND TO DJANGO
    ========================= */

    fetch("/report-found/", {

        method: "POST",

        headers: {
            "X-CSRFToken": csrfToken
        },

        body: formData

    })

    .then(async function (response) {

        if (!response.ok) {

            const errorText =
                await response.text();

            console.error(
                "Django error:",
                errorText
            );

            throw new Error(
                "Could not submit the found item report."
            );
        }

        return response;
    })


    /* =========================
       SUCCESS
    ========================= */

    .then(function () {

        formMessage.className =
            "message success";

        formMessage.textContent =
            "Your found item report has been submitted successfully.";


        form.reset();


        imagePreview.innerHTML = "";

        imagePreview.style.display = "none";


        window.scrollTo({

            top: document.body.scrollHeight,

            behavior: "smooth"

        });


        console.log(
            "Found item saved successfully."
        );

    })


    /* =========================
       ERROR
    ========================= */

    .catch(function (error) {

        console.error(
            "Form submission error:",
            error
        );

        showError(error.message);

    })


    /* =========================
       ENABLE BUTTON AGAIN
    ========================= */

    .finally(function () {

        submitButton.disabled = false;

        submitButton.textContent =
            "Report Found Item";

    });

});


/* =========================
   GET CSRF COOKIE
========================= */

function getCookie(name) {

    let cookieValue = null;


    if (
        document.cookie &&
        document.cookie !== ""
    ) {

        const cookies =
            document.cookie.split(";");


        for (let cookie of cookies) {

            cookie = cookie.trim();


            if (
                cookie.substring(
                    0,
                    name.length + 1
                ) === name + "="
            ) {

                cookieValue =
                    decodeURIComponent(
                        cookie.substring(
                            name.length + 1
                        )
                    );

                break;
            }
        }
    }


    return cookieValue;
}


/* =========================
   ERROR MESSAGE
========================= */

function showError(text) {

    formMessage.className =
        "message error";

    formMessage.textContent =
        text;


    formMessage.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

}