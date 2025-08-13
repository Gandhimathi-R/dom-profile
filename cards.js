import { createProfileCard } from './createCard.js';

document.getElementById("addProfileBtn").addEventListener("click", () => {
    const name = document.getElementById("nameInput").value.trim();
    const role = document.getElementById("roleInput").value.trim();

    // Name should only contain letters and spaces
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        alert("Name must only contain letters and spaces!");
        return;
    }

    // Role should only contain letters and spaces
    if (!/^[a-zA-Z\s]+$/.test(role)) {
        alert("Role must only contain letters and spaces!");
        return;
    }

    createProfileCard(name, role);
});

// Create a plain generic card
export function createGenericCard(text = "A new dynamic card ✨") {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = "Card";

  const body = document.createElement("p");
  body.textContent = text;

  const actions = document.createElement("div");
  actions.className = "actions";

  const del = document.createElement("button");
  del.type = "button";
  del.className = "btn btn-danger";
  del.textContent = "Delete";
  del.dataset.action = "delete";

  actions.appendChild(del);
  card.append(title, body, actions);
  return card;
}

// Create a profile card
export function createProfileCard(name, role) {
  const card = document.createElement("article");
  card.className = "card";
  card.classList.add("card");


  const title = document.createElement("h3");
  title.textContent = name;

  const roleEl = document.createElement("span");
  roleEl.className = "badge";
  roleEl.textContent = role;

  const about = document.createElement("p");
  about.textContent = `Role: ${role}`;

  const actions = document.createElement("div");
  actions.className = "actions";

  const del = document.createElement("button");
  del.type = "button";
  del.className = "btn btn-danger";
  del.textContent = "Remove";
  del.dataset.action = "delete";

  actions.appendChild(del);
  card.append(title, roleEl, about, actions);
  return card;
}
