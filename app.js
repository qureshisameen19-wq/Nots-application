let addBtn = document.querySelector(".addBtn");
let cancelBtn = document.querySelector(".cancel");
let note = document.querySelector(".note");
let list = document.querySelector(".list");

let count = 1;

// Add Note
addBtn.addEventListener("click", function () {

    if (note.value.trim() === "") {
        alert("Please write a note first!");
        return;
    }

    let card = document.createElement("div");
    card.classList.add("listCard");

    card.innerHTML = `
        <h3>📝 Note ${count}</h3>
        <p>${note.value}</p>

        <div class="cardBtns">
            <button class="edit">Edit</button>
            <button class="dlt">Delete</button>
        </div>
    `;

    list.appendChild(card);

    count++;
    note.value = "";
});

// Clear Input
cancelBtn.addEventListener("click", function () {
    note.value = "";
});

// Edit Note
list.addEventListener("click", function (event) {

    if (event.target.classList.contains("edit")) {

        let noteText =
            event.target.parentElement.previousElementSibling;

        let updatedText = prompt(
            "Edit your note:",
            noteText.textContent
        );

        if (
            updatedText !== null &&
            updatedText.trim() !== ""
        ) {
            noteText.textContent = updatedText;
        }
    }

    // Delete Note
    if (event.target.classList.contains("dlt")) {

        let card =
            event.target.closest(".listCard");

        card.remove();
    }
});