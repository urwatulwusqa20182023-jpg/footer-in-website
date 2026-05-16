let index = 0;
let messages = ["Burj-khalifa", "City", "Makkah-clocktower"];
let colors = ["#ffadad", "#caffbf", "#9bf6ff"];

function showSlides() {
    // Changed "slides" to "myslides" to match your HTML class
    let slides = document.getElementsByClassName(".myslides");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    index++;
    if (index > slides.length) index = 1;

    slides[index - 1].style.display = "block";

    // Updates the text and background
    document.getElementById("caption").innerHTML = messages[index - 1];
    document.getElementById("number").innerHTML = "Slide " + index;
    document.body.style.backgroundColor = colors[index - 1];

    // Loops the function every 3 seconds
    setTimeout(showSlides, 3000);
}

showSlides();
