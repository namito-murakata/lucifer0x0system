// Foundation scaffold. Edit the arrays below to add pages or products.

const NAV_ITEMS = [
  { label: "Home", href: "#" },
  { label: "Products", href: "#products" },
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
];

const PRODUCTS = [
  { id: 1, name: "Sample Product", price: "¥0", image: "" },
];

function renderNav() {
  const menu = document.getElementById("nav-menu");
  if (!menu) return;
  menu.replaceChildren(...NAV_ITEMS.map((item) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = item.href;
    a.textContent = item.label;
    li.appendChild(a);
    return li;
  }));
}

function setupNavToggle() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function createCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  if (product.image) {
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    card.appendChild(img);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "product-card__placeholder";
    card.appendChild(placeholder);
  }

  const info = document.createElement("div");
  info.className = "info";

  const title = document.createElement("h3");
  title.textContent = product.name;
  info.appendChild(title);

  const price = document.createElement("p");
  price.className = "price";
  price.textContent = product.price;
  info.appendChild(price);

  card.appendChild(info);
  return card;
}

function renderProducts() {
  const container = document.getElementById("products");
  if (!container) return;
  container.replaceChildren(...PRODUCTS.map(createCard));
}

document.getElementById("year").textContent = new Date().getFullYear();
renderNav();
setupNavToggle();
renderProducts();