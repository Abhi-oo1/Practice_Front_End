document.addEventListener("DOMContentLoaded", function () {
    const enrollButton = document.getElementById("enrollButton");
    const viewProgressButton = document.getElementById("viewProgressButton");
    const progressContainer = document.getElementById("progressContainer");
    const progressElement = document.getElementById("progress");
    let progress = 0;
    let interval;

    enrollButton.addEventListener("click", function () {
        // Simulate enrollment
        enrollButton.disabled = true;
        enrollButton.innerText = "Enrolled";

        // Show the "View Progress" button and progress container
        viewProgressButton.style.display = "inline-block";
        progressContainer.style.display = "block";

        // Simulate progress tracking
        interval = setInterval(function () {
            progress += 1;
            progressElement.innerText = progress + "%";
            if (progress === 100) {
                clearInterval(interval);
            }
        }, 1000); // Progress updates every 1 second (1000 milliseconds).
    });
});