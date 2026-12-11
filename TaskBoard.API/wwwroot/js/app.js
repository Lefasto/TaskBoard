"use strict";

const API_URL = "/api/tasks";

const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskDescription = document.getElementById("taskDescription");

const todoTasks = document.getElementById("todoTasks");
const progressTasks = document.getElementById("progressTasks");
const doneTasks = document.getElementById("doneTasks");

const messageElement = document.getElementById("message");

const editDialog = document.getElementById("editDialog");
const editForm = document.getElementById("editForm");
const editTaskId = document.getElementById("editTaskId");
const editTitle = document.getElementById("editTitle");
const editDescription = document.getElementById("editDescription");
const editStatus = document.getElementById("editStatus");
const cancelEdit = document.getElementById("cancelEdit");

let tasks = [];

const statusLabels = {
    Todo: "To Do",
    InProgress: "In Progress",
    Done: "Done"
};

// --------------------------------------------------
// API-Kommunikation
// --------------------------------------------------

async function apiRequest(url, options = {}) {
    const response = await fetch(url, options);

    if (!response.ok) {
        let errorMessage = `HTTP-Fehler: ${response.status}`;

        try {
            const error = await response.json();

            if (error.errors) {
                errorMessage = Object.values(error.errors)
                    .flat()
                    .join(" ");
            } else if (error.detail) {
                errorMessage = error.detail;
            } else if (error.title) {
                errorMessage = error.title;
            }
        } catch {
            // Keine JSON-Fehlerantwort vorhanden.
        }

        throw new Error(errorMessage);
    }

    if (response.status === 204) {
        return null;
    }

    return await response.json();
}

// --------------------------------------------------
// Aufgaben laden
// --------------------------------------------------

async function loadTasks() {
    try {
        tasks = await apiRequest(API_URL);
        renderTasks();
    } catch (error) {
        showMessage(
            `Aufgaben konnten nicht geladen werden: ${error.message}`,
            true
        );
    }
}

// --------------------------------------------------
// Kanban-Board darstellen
// --------------------------------------------------

function renderTasks() {
    todoTasks.replaceChildren();
    progressTasks.replaceChildren();
    doneTasks.replaceChildren();

    for (const task of tasks) {
        const card = createTaskCard(task);

        switch (task.status) {
            case "Todo":
                todoTasks.appendChild(card);
                break;

            case "InProgress":
                progressTasks.appendChild(card);
                break;

            case "Done":
                doneTasks.appendChild(card);
                break;

            default:
                console.warn("Unbekannter Status:", task.status);
        }
    }
}

// --------------------------------------------------
// Aufgabenkarte erstellen
// --------------------------------------------------

function createTaskCard(task) {
    const card = document.createElement("article");
    card.className = "task-card";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const description = document.createElement("p");
    description.textContent = task.description || "";

    const statusSelect = document.createElement("select");
    statusSelect.className = "task-status";
    statusSelect.setAttribute(
        "aria-label",
        `Status von ${task.title}`
    );

    for (const [value, label] of Object.entries(statusLabels)) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        statusSelect.appendChild(option);
    }

    statusSelect.value = task.status;

    statusSelect.addEventListener("change", async () => {
        const newStatus = statusSelect.value;
        statusSelect.disabled = true;

        try {
            await updateTaskStatus(task.id, newStatus);
        } catch {
            statusSelect.value = task.status;
        } finally {
            statusSelect.disabled = false;
        }
    });

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Bearbeiten";

    editButton.addEventListener("click", () => {
        openEditDialog(task);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Löschen";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", () => {
        deleteTask(task.id);
    });

    actions.append(editButton, deleteButton);

    card.append(title, description, statusSelect, actions);

    return card;
}

// --------------------------------------------------
// Aufgabe erstellen
// --------------------------------------------------

taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = taskTitle.value.trim();
    const description = taskDescription.value.trim();

    if (!title) {
        showMessage("Bitte einen Titel eingeben.", true);
        return;
    }

    const submitButton = taskForm.querySelector(
        'button[type="submit"]'
    );

    submitButton.disabled = true;

    try {
        await apiRequest(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                description
            })
        });

        taskForm.reset();

        showMessage("Aufgabe erfolgreich erstellt.");

        await loadTasks();
    } catch (error) {
        showMessage(error.message, true);
    } finally {
        submitButton.disabled = false;
    }
});

// --------------------------------------------------
// Aufgabe bearbeiten
// --------------------------------------------------

function openEditDialog(task) {
    editTaskId.value = task.id;
    editTitle.value = task.title;
    editDescription.value = task.description || "";
    editStatus.value = task.status;

    editDialog.showModal();
}

cancelEdit.addEventListener("click", () => {
    editDialog.close();
});

editForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const id = Number(editTaskId.value);

    const title = editTitle.value.trim();
    const description = editDescription.value.trim();
    const status = editStatus.value;

    if (!title) {
        showMessage("Der Titel darf nicht leer sein.", true);
        return;
    }

    const saveButton = editForm.querySelector(
        'button[type="submit"]'
    );

    saveButton.disabled = true;

    try {
        await apiRequest(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                description,
                status
            })
        });

        editDialog.close();

        showMessage("Aufgabe erfolgreich aktualisiert.");

        await loadTasks();
    } catch (error) {
        showMessage(error.message, true);
    } finally {
        saveButton.disabled = false;
    }
});

// --------------------------------------------------
// Status ändern
// --------------------------------------------------

async function updateTaskStatus(id, status) {
    try {
        await apiRequest(`${API_URL}/${id}/status`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                status
            })
        });

        showMessage("Status erfolgreich geändert.");

        await loadTasks();
    } catch (error) {
        showMessage(error.message, true);
        throw error;
    }
}

// --------------------------------------------------
// Aufgabe löschen
// --------------------------------------------------

async function deleteTask(id) {
    const confirmed = confirm(
        "Möchtest du diese Aufgabe wirklich löschen?"
    );

    if (!confirmed) {
        return;
    }

    try {
        await apiRequest(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        showMessage("Aufgabe erfolgreich gelöscht.");

        await loadTasks();
    } catch (error) {
        showMessage(error.message, true);
    }
}

// --------------------------------------------------
// Rückmeldungen anzeigen
// --------------------------------------------------

function showMessage(text, isError = false) {
    messageElement.textContent = text;

    messageElement.className = isError
        ? "error"
        : "success";
}

// --------------------------------------------------
// Anwendung initialisieren
// --------------------------------------------------

loadTasks();
