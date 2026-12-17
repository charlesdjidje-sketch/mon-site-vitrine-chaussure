const products = [
  {
    id: 1,
    name: "Les Baskets Club",
    category: "sneakers",
    color: "Blanc cassé / Sauge",
    price: 89,
    tag: "BEST-SELLER",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
    alt: "Basket rouge au style rétro"
  },
  {
    id: 2,
    name: "Les Baskets Midi",
    category: "sneakers",
    color: "Crème / Terracotta",
    price: 95,
    tag: "NOUVEAU",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
    alt: "Sneaker claire en cuir"
  },
  {
    id: 3,
    name: "Les Basses Studio",
    category: "ville",
    color: "Sable / Blanc",
    price: 79,
    tag: "",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80",
    alt: "Basket basse en toile"
  },
  {
    id: 4,
    name: "Les Baskets Tempo",
    category: "running",
    color: "Gris doux / Citron",
    price: 110,
    tag: "LÉGÈRES",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=700&q=80",
    alt: "Basket de sport confortable"
  },
  {
    id: 5,
    name: "Les Montantes Rue",
    category: "ville",
    color: "Noir / Écru",
    price: 99,
    tag: "",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=700&q=80",
    alt: "Chaussure montante urbaine"
  },
  {
    id: 6,
    name: "Les Baskets Aube",
    category: "running",
    color: "Beige / Ciel",
    price: 105,
    tag: "COUP DE CŒUR",
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=700&q=80",
    alt: "Basket légère aux tons clairs"
  }
];

const productGrid = document.querySelector("#product-grid");
const cartCount = document.querySelector("#cart-count");
const cartButton = document.querySelector("#cart-button");
const toast = document.querySelector("#toast");
const cart = new Map();
let toastTimeout;

function renderProducts(filter = "tout") {
  const visibleProducts = filter === "tout"
    ? products
    : products.filter((product) => product.category === filter);

  productGrid.innerHTML = visibleProducts.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.alt}" loading="lazy">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        <button class="favorite" type="button" aria-label="Ajouter ${product.name} aux favoris" aria-pressed="false">♡</button>
      </div>
      <div class="product-info">
        <div class="product-title-row"><h3>${product.name}</h3><strong>${product.price}€</strong></div>
        <p class="product-meta">${product.color}</p>
        <button class="add-button" type="button" data-product-id="${product.id}">Ajouter au panier <span aria-hidden="true">+</span></button>
      </div>
    </article>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2600);
}

document.querySelector(".filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  document.querySelector(".filter-button.active").classList.remove("active");
  button.classList.add("active");
  renderProducts(button.dataset.filter);
});

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-product-id]");
  if (addButton) {
    const product = products.find((item) => item.id === Number(addButton.dataset.productId));
    if (!product) return;

    cart.set(product.id, (cart.get(product.id) || 0) + 1);
    const itemCount = Array.from(cart.values()).reduce((total, quantity) => total + quantity, 0);
    cartCount.textContent = itemCount;
    showToast(`${product.name} ajouté au panier`);
    return;
  }

  const favoriteButton = event.target.closest(".favorite");
  if (favoriteButton) {
    const selected = favoriteButton.getAttribute("aria-pressed") !== "true";
    favoriteButton.setAttribute("aria-pressed", String(selected));
    favoriteButton.classList.toggle("selected", selected);
    favoriteButton.textContent = selected ? "♥" : "♡";
  }
});

cartButton.addEventListener("click", () => {
  const itemCount = Array.from(cart.values()).reduce((total, quantity) => total + quantity, 0);
  showToast(itemCount ? `Votre panier contient ${itemCount} article${itemCount > 1 ? "s" : ""}.` : "Votre panier est encore vide.");
});

renderProducts();
