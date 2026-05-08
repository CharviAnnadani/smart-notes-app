function addNote() {

    const noteInput = document.getElementById("noteText");
    const notesContainer = document.getElementById("notesContainer");

    const noteText = noteInput.value.trim();

    if (noteText === "") {
        alert("Please enter a note");
        return;
    }

    // Create Note Card
    const note = document.createElement("div");
    note.classList.add("note");

    // Note Content
    note.innerHTML = `
        <p>${noteText}</p>
        <button class="delete-btn">Delete</button>
    `;

    // Delete Function
    note.querySelector(".delete-btn").addEventListener("click", function () {
        note.remove();
    });

    // Add Note to Container
    notesContainer.appendChild(note);

    // Clear Input
    noteInput.value = "";
}