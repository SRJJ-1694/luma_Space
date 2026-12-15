
const categoryButtons = document.querySelectorAll(".category-card");

const message = document.getElementById("selection-message");

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedCategory = button.dataset.category;

        message.textContent =
            "You selected: " + selectedCategory +
            ". Product customisation is coming soon!";

    });

});
