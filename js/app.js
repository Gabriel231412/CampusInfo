// Stocăm datele preluate din JSON
let resourcesData = [];

// 1️⃣ Fetch JSON-ul
fetch("data/resources.json")
  .then(response => response.json())  // Transformă în obiect JS
  .then(data => {
    resourcesData = data;
    displayResources(data);    // afișare toate resursele
    displayTags(data);         // afișare tag-uri
  })
  .catch(error => console.error("Eroare la încărcarea JSON:", error));

// 2️⃣ Funcție: afișare resurse în carduri
function displayResources(data) {
  const container = document.getElementById("resource-list");
  container.innerHTML = "";  // curățăm containerul

  data.forEach(resource => { // folosește forEach
    const card = document.createElement("div");
    card.className = "card";

    // folosim map() pentru tag-uri
    const tagsHTML = resource.tags.map(tag => `<span class="tag">${tag}</span>`).join("");

    card.innerHTML = `
      <h3>${resource.name}</h3>
      <p><strong>Locatie:</strong> ${resource.location}</p>
      <p><strong>Program:</strong> ${resource.program}</p>
      <div>${tagsHTML}</div>
    `;

    container.appendChild(card);  // appendChild
  });
}

// 3️⃣ Funcție: filtrează doar resurse de studiu
function filterStudy() {
  const filtered = resourcesData.filter(r => r.type === "studiu");  // filter
  displayFiltered(filtered);
}

// 4️⃣ Funcție: afișare rezultate filtrate
function displayFiltered(data) {
  const container = document.getElementById("filtered-list");
  container.innerHTML = "";

  data.forEach(resource => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${resource.name}</h3>
      <p>${resource.location}</p>
    `;

    container.appendChild(card);
  });
}

// 5️⃣ Funcție: afișare toate tag-urile unice
function displayTags(data) {
  const tagContainer = document.getElementById("tag-list");

  // flatMap + new Set pentru a elimina duplicatele
  const allTags = [...new Set(data.flatMap(r => r.tags))];

  allTags.forEach(tag => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = tag;
    tagContainer.appendChild(span);
  });
}

// 6️⃣ Event listener pentru butonul de filtrare
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector("button");
  if (btn) {
    btn.addEventListener("click", filterStudy);
  }
});