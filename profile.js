document.addEventListener("DOMContentLoaded", function () {

    // Get stored data
    const displayName = localStorage.getItem("display-name");

    if (displayName) {
        document.getElementById("display-name").innerText = displayName;
    }

});
