document.addEventListener("DOMContentLoaded", function () {
    const profile = document.getElementById("profile");
    const profileDetails = document.getElementById("profile-details");

    profile.addEventListener("click", function (event) {
        // Toggle the display of profile details
        if (profileDetails.style.display === "block") {
            profileDetails.style.display = "none";
        } else {
            profileDetails.style.display = "block";
        }
        event.stopPropagation(); // Prevent the event from propagating to the document click listener
    });

    // Close the profile details when clicking outside of it
    document.addEventListener("click", function (event) {
        if (!profile.contains(event.target) && profileDetails.style.display === "block") {
            profileDetails.style.display = "none";
        }
    });
});
