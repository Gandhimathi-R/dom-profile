const btnAddProfile = document.getElementById("btn-add-profile");
const container = document.getElementById("card-container");
const cardCount = document.getElementById("card-count");

const nameInput = document.getElementById("nameInput");
const roleInput = document.getElementById("roleInput");

// Function → Update card count
function updateCount() {
  const count = container.querySelectorAll(".card").length;
  cardCount.textContent = `Total Cards: ${count}`;
}

// Function → Create profile card
function createProfileCard(name, role) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <h2>${name}</h2>
    <p>${role}</p>
    <button data-action="delete">Delete</button>
  `;
  return card;
}

// Event → Add Profile
btnAddProfile.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const role = roleInput.value.trim();

  // Validation
  if (!name) {
    alert("Please enter a name.");
    nameInput.focus();
    return;
  }
  if (!role) {
    alert("Please enter a role.");
    roleInput.focus();
    return;
  }

  // Create and add card
  const card = createProfileCard(name, role);
  container.prepend(card);
  updateCount();

  // Clear inputs
  nameInput.value = "";
  roleInput.value = "";
});

// Event delegation → Delete button
container.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='delete']");
  if (!btn) return;

  const card = btn.closest(".card");
  card?.remove();
  updateCount();
});
