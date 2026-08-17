// ===============================
// START BUTTON
// ===============================

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function () {

    document.getElementById("story").scrollIntoView({
        behavior: "smooth"
    });

});


// ===============================
// STORY ANIMATION
// ===============================

const storyCards = document.querySelectorAll(".story-card");

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.15
    }
);


storyCards.forEach(function (card) {
    observer.observe(card);
});


// ===============================
// DARK / LIGHT MODE
// ===============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "☀️";

    } else {

        themeBtn.textContent = "🌙";

    }

});