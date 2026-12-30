const btn = document.getElementById("helloBtn");
const heading = document.getElementById("heading");

let count = 0;

function changeHeading() {

    if (count === 0) {
        heading.textContent = "Welcome this is my website.";
    }
    else if (count === 1) {
        heading.textContent = "So, this is my site.";
    }
    else if (count === 2) {
        heading.textContent = "Why are you clicking again?";
    }

    count = (count + 1) % 3;
}

btn.addEventListener("click", changeHeading);