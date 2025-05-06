let allItems = [];

async function loadMenuData() {
  const spinner = document.getElementById("menu-spinner");
  spinner.classList.remove("hidden");

  try {
    const res = await fetch("data/all-items.json");
    const json = await res.json();
    allItems = json.data;
    renderCards();
    renderTable("all");
  } catch (error) {
    console.error("Error loading menu:", error);
  } finally {
    spinner.classList.add("hidden");
  }
}

function renderCards() {
  const cardContainer = document.getElementById("menu-cards");
  const newItems = allItems.filter((item) => item.is_new);
  cardContainer.innerHTML = newItems
    .map(
      (item) => `
        <div class="menu-card">
          <img src="${item.imagem_url || "assets/images/placeholder.png"}" alt="${item.name}">
          <div class="card-content">
            <h4>${item.name}</h4>
            <p>${item.short_description}</p>
            <p class="price">R$ ${item.price.toFixed(2)}</p>
            <a href="#" class="btn btn-main-order">Order Now</a>
          </div>
        </div>
      `
    )
    .join("");
}

function renderTable(filter = "all") {
  const tbody = document.getElementById("menu-table-body");
  let filtered = [...allItems];

  if (filter !== "all") {
    filtered = filtered.filter(
      (item) =>
        item.type.toLowerCase().trim() === filter.toLowerCase().trim()
    );
  }

  tbody.innerHTML = filtered
    .map(
      (item) => `
        <tr>
          <td>${item.name}</td>
          <td>${item.type}</td>
          <td>R$ ${item.price.toFixed(2)}</td>
        </tr>
      `
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      renderTable(filter);
    });
  });

  loadMenuData();
});