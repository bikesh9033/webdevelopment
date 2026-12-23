
const boxes = document.querySelectorAll(".box");

boxes.forEach(function(box) {
    box.addEventListener("mouseenter", function() {
        const color = box.dataset.color;
        box.style.backgroundColor = color;
        box.style.color = color === "yellow" ? "black" : "white";
    });

    box.addEventListener("mouseleave", function() {
        box.style.backgroundColor = "white";
        box.style.color = "black";
    });
});
