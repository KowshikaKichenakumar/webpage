
var weddingBtn = document.getElementById("weddingBtn");
if (weddingBtn) {
    weddingBtn.addEventListener("click", function() {
        window.location.href = "index2.html";
    });
}


const continueBtn = document.getElementById("continueBtn");
if (continueBtn) {
    continueBtn.addEventListener("click", function() {
        window.location.href = "index3.html";
    });
}

var cardBtn = document.getElementById("cardBtn");
if (cardBtn) {
    cardBtn.addEventListener("click", function() {
        window.location.href = "index2.html";
    });
}

const slider = document.querySelector(".stories-slider");
const leftBtn = document.querySelector(".left-btn");
const rightBtn = document.querySelector(".right-btn");


let cardWidth = slider.querySelector(".story-card").offsetWidth + 20;

let scrollAmount = 0;

rightBtn.addEventListener("click", () => {
    slider.scrollTo({
        left: (scrollAmount += cardWidth * 2),
        behavior: "smooth"
    });
});

leftBtn.addEventListener("click", () => {
    slider.scrollTo({
        left: (scrollAmount -= cardWidth * 2),
        behavior: "smooth"
    });

    if (scrollAmount < 0) scrollAmount = 0;
});





