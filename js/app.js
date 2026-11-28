/**
 * Tapri — Roadside Chai & Snacks
 *
 * Renders the menu on the landing page from a simple array.
 */

const MENU_ITEMS = [
  { emoji: "🫖", name: "Kulhad Masala Chai", description: "Assam CTC, fresh ginger & cardamom, in a clay kulhad.", price: "₹30" },
  { emoji: "🥛", name: "Cutting Chai", description: "Half-glass, extra kadak — the station classic.", price: "₹15" },
  { emoji: "🫚", name: "Adrak Chai", description: "Pounded ginger, boiled slow, no shortcuts.", price: "₹20" },
  { emoji: "🍞", name: "Bun Maska", description: "Soft bun, cold Amul butter, sugar crystals.", price: "₹40" },
  { emoji: "🥟", name: "Samosa", description: "Spiced potato, flaky crust, green chutney.", price: "₹25" },
  { emoji: "🍟", name: "Vada Pav", description: "Batata vada, garlic chutney, toasted pav.", price: "₹35" },
];

function renderMenu() {
  const grid = document.getElementById("menu-grid");
  if (!grid) return;
  grid.innerHTML = MENU_ITEMS.map(
    (item) => `
      <article class="menu-card">
        <span class="price-badge">${item.price}</span>
        <div class="emoji">${item.emoji}</div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
      </article>`
  ).join("");
}

document.addEventListener("DOMContentLoaded", renderMenu);
