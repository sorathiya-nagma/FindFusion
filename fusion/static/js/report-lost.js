const form = document.getElementById("lostItemForm");
const message = document.getElementById("message");
const imageInput = document.getElementById("itemImage");
const imagePreview = document.getElementById("imagePreview");
const generateBtn = document.getElementById("generateImageBtn");
const aiPreview = document.getElementById("aiPreview");

console.log("FindFusion report-lost.js loaded successfully.");


// =========================
// UPLOAD IMAGE PREVIEW
// =========================

imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) {
        imagePreview.style.display = "none";
        return;
    }

    if (!file.type.startsWith("image/")) {
        showError("Please select a valid image.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {

        imagePreview.innerHTML = `
            <img
                src="${event.target.result}"
                alt="Lost item preview"
            >
        `;

        imagePreview.style.display = "block";
    };

    reader.readAsDataURL(file);
});


// =========================
// AI IMAGE GENERATION
// =========================

generateBtn.addEventListener("click", async function () {

    console.log("AI Generate button clicked.");

    const item =
        document.getElementById("lostItem").value.trim();

    const description =
        document.getElementById("description").value.trim();


    if (item === "") {
        showError("Enter the lost item name first.");
        return;
    }

    if (description === "") {
        showError(
            "Enter a description before generating an image."
        );
        return;
    }


    generateBtn.disabled = true;
    generateBtn.innerHTML = "Generating image...";


    aiPreview.style.display = "block";

    aiPreview.innerHTML = `
        <div class="ai-placeholder">
            <span>✦</span>
            <p>
                Creating a visual representation
                from your description...
            </p>
        </div>
    `;


    const formData = new FormData();

    formData.append("description", description);
    formData.append("category", item);
    formData.append("color", "");


    const csrfToken = getCookie("csrftoken");


    try {

        console.log("Sending AI request...");

        const response = await fetch(
            "/generate-ai-image/",
            {
                method: "POST",

                headers: {
                    "X-CSRFToken": csrfToken
                },

                body: formData
            }
        );


        console.log(
            "AI response status:",
            response.status
        );


        const data = await response.json();


        if (!response.ok || !data.success) {

            throw new Error(
                data.error ||
                "Image generation failed."
            );
        }


        // Show generated image

        aiPreview.innerHTML = `
            <img
                src="${data.image}"
                alt="AI generated lost item"
                style="
                    max-width: 100%;
                    border-radius: 10px;
                    display: block;
                "
            >
        `;


        message.className =
            "message success";

        message.textContent =
            "AI image generated successfully.";


        console.log(
            "AI image generated:",
            data.image
        );


    } catch (error) {

        console.error(
            "AI generation error:",
            error
        );


        aiPreview.innerHTML = `
            <div class="ai-placeholder">
                <span>!</span>
                <p>${error.message}</p>
            </div>
        `;


        showError(
            "Could not generate the AI image."
        );


    } finally {

        generateBtn.disabled = false;

        generateBtn.innerHTML =
            "<span>✦</span> Generate Image from Description";
    }
});


// =========================
// FORM SUBMIT TO DJANGO
// =========================

form.addEventListener("submit", async function (event) {

    event.preventDefault();


    const item =
        document.getElementById("lostItem").value.trim();

    const description =
        document.getElementById("description").value.trim();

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


    message.className = "message";
    message.textContent = "";


    // =========================
    // VALIDATION
    // =========================

    if (item === "") {
        showError("Please enter the lost item.");
        return;
    }

    if (description === "") {
        showError("Please enter an item description.");
        return;
    }

    if (location === "") {
        showError("Please enter where the item was lost.");
        return;
    }

    if (date === "") {
        showError("Please select the lost date.");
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


    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!emailPattern.test(email)) {
        showError("Please enter a valid email address.");
        return;
    }


    // =========================
    // SEND DATA TO DJANGO
    // =========================

    const submitButton =
        form.querySelector(".report-btn");

    submitButton.disabled = true;

    submitButton.textContent =
        "Submitting Report...";


    const formData = new FormData();


    // Django field names

    formData.append(
        "item_name",
        item
    );

    formData.append(
        "description",
        description
    );

    formData.append(
        "category",
        item
    );

    formData.append(
        "color",
        ""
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
        ""
    );


    // Add real uploaded image if selected

    if (imageInput.files.length > 0) {

        formData.append(
            "image",
            imageInput.files[0]
        );
    }


    // CSRF token

    const csrfToken =
        getCookie("csrftoken");


    try {

        console.log(
            "Submitting lost item to Django..."
        );


        const response = await fetch(
            "/report-lost/",
            {
                method: "POST",

                headers: {
                    "X-CSRFToken": csrfToken
                },

                body: formData
            }
        );


        console.log(
            "Submit response:",
            response.status
        );


        if (!response.ok) {

            const errorText =
                await response.text();

            console.error(
                "Django error:",
                errorText
            );

            throw new Error(
                "Could not submit the lost item report."
            );
        }


        // Django redirects after successful save

        if (
            response.redirected ||
            response.url.includes("/report-lost/")
        ) {

            message.className =
                "message success";

            message.textContent =
                "Your lost item report has been submitted successfully.";

            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: "smooth"
            });

            console.log(
                "Lost item saved successfully."
            );

        }


    } catch (error) {

        console.error(
            "Form submission error:",
            error
        );


        showError(
            error.message
        );


    } finally {

        submitButton.disabled = false;

        submitButton.textContent =
            "Report Lost Item";
    }

});


// =========================
// GET CSRF COOKIE
// =========================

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


// =========================
// ERROR MESSAGE
// =========================

function showError(text) {

    message.className =
        "message error";

    message.textContent =
        text;


    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}