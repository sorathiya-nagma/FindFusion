const category = document.getElementById("category");
const locationInput = document.getElementById("location");
const date = document.getElementById("date");
const description = document.getElementById("description");
const searchButton = document.getElementById("searchButton");


// ========================================
// FIND MATCH
// ========================================

searchButton.addEventListener("click", function () {

    const categoryValue = category.value.trim();
    const locationValue = locationInput.value.trim();
    const dateValue = date.value;
    const descriptionValue = description.value.trim();


    // Check all required fields

    if (
        !categoryValue ||
        !locationValue ||
        !dateValue ||
        !descriptionValue
    ) {

        alert(
            "Please enter category, location, date and description."
        );

        return;

    }


    // Create URL parameters

    const params = new URLSearchParams();


    params.append(
        "category",
        categoryValue
    );


    params.append(
        "location",
        locationValue
    );


    params.append(
        "date",
        dateValue
    );


    params.append(
        "description",
        descriptionValue
    );


    // Send search request to Django

    window.location.href =
        "/find-item/?" + params.toString();

});



// ========================================
// MATCH PROGRESS BARS
// ========================================

document.querySelectorAll(".progress-bar").forEach(function (bar) {

    const score = bar.dataset.match;

    if (score) {

        bar.style.width = score + "%";

    }

});



// ========================================
// VIEW DETAILS
// ========================================

function viewDetails(itemName) {

    alert(
        "Found Item: " + itemName
    );

}
