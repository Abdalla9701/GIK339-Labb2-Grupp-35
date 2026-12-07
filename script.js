const checkbox = document.querySelector(".checkbox");
const textFields = document.getElementsByClassName("textfield");
const button = document.getElementById("removeButton");
const box = document.querySelector("#box");

function handleInput(event) {
    console.log(event.target);

    if (event.target.id === "content") {
        box.textContent = event.target.value;
    }
}

checkbox.addEventListener("change", function () {
    box.style.backgroundColor = textFields[0].value;
});

for (const field of textFields) {
    field.addEventListener("input", handleInput);
}

button.addEventListener("click", function () {
    box.remove();
});