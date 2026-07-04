const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const file = "./notes.json";
if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify([], null, 2));
}

function getNotes() {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
}

function saveNotes(notes) {
    fs.writeFileSync(file, JSON.stringify(notes, null, 2));
}

rl.question("What do you want to do? (add/list/read/remove/update): ", (operation) => {

    if (operation === "add") {

        rl.question("Enter title: ", (title) => {

            rl.question("Enter body: ", (body) => {

                const notes = getNotes();

                notes.push({
                    title,
                    body
                });

                saveNotes(notes);

                console.log("New object saved in JSON.");

                rl.close();

            });

        });

    }

    else if (operation === "list") {

        const notes = getNotes();

        notes.forEach(note => {
            console.log(note.title);
        });

        rl.close();

    }

    else if (operation === "read") {

        rl.question("Enter title: ", (title) => {

            const notes = getNotes();

            const note = notes.find(n => n.title === title);

            if (note) {
                console.log(note.body);
            } else {
                console.log("Note not found.");
            }

            rl.close();

        });

    }

    else if (operation === "remove") {

        rl.question("Enter title: ", (title) => {

            const notes = getNotes();

            const newNotes = notes.filter(n => n.title !== title);

            saveNotes(newNotes);

            console.log("Note deleted.");

            rl.close();

        });

    }

    else if (operation === "update") {

        rl.question("Enter title: ", (title) => {

            rl.question("Enter new body: ", (body) => {

                const notes = getNotes();

                const note = notes.find(n => n.title === title);

                if (note) {
                    note.body = body;
                    saveNotes(notes);
                    console.log("Body updated.");
                } else {
                    console.log("Note not found.");
                }

                rl.close();

            });

        });

    }

    else {

        console.log("Invalid operation.");

        rl.close();

    }

});