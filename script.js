function toggleMenu() {
  const navLinks = document.querySelector(".nav-links");
  navLinks.classList.toggle("active");
}

// Products

const products = [
  {
    category: "Suggested Products",
    items: [
      { name: "Sofa", price: 59.99, image: "./assets/sofa.jpg" },
      { name: "Monitor", price: 89.99, image: "./assets/monitor.jpg" },
      { name: "Mobile", price: 99.99, image: "./assets/mobile1.jpg" },
      { name: "Laptop", price: 799.99, image: "./assets/laptop.jpg" },
      { name: "Watch", price: 79.99, image: "./assets/watch.jpg" },
    ],
  },
  {
    category: "Electronics",
    items: [
      { name: "Mobile", price: 99.99, image: "./assets/mobile1.jpg" },
      { name: "Mouse", price: 499.99, image: "./assets/mouse.jpg" },
      { name: "Headphones", price: 459.99, image: "./assets/headphones.jpg" },
      { name: "Laptop", price: 799.99, image: "./assets/laptop.jpg" },
      { name: "Monitor", price: 89.99, image: "./assets/monitor.jpg" },
      { name: "Headphones", price: 459.99, image: "./assets/headphones.jpg" },
      { name: "Laptop", price: 799.99, image: "./assets/laptop.jpg" },
      { name: "Monitor", price: 89.99, image: "./assets/monitor.jpg" },
      { name: "Mouse", price: 499.99, image: "./assets/mouse.jpg" },
      { name: "Mobile", price: 99.99, image: "./assets/mobile1.jpg" },
    ],
  },
  {
    category: "Fashion",
    items: [
      {
        name: "T-Shirt",
        price: 19.99,
        image: "https://dummyimage.com/200x200/ddd/000&text=T-Shirt",
      },
      {
        name: "Jeans",
        price: 49.99,
        image: "https://dummyimage.com/200x200/ddd/000&text=Jeans",
      },
      {
        name: "Sneakers",
        price: 79.99,
        image: "https://dummyimage.com/200x200/ddd/000&text=Sneakers",
      },
      {
        name: "Jacket",
        price: 99.99,
        image: "https://dummyimage.com/200x200/ddd/000&text=Jacket",
      },
      {
        name: "Sunglasses",
        price: 39.99,
        image: "https://dummyimage.com/200x200/ddd/000&text=Sunglasses",
      },
      {
        name: "Hat",
        price: 29.99,
        image: "https://dummyimage.com/200x200/ddd/000&text=Hat",
      },
      {
        name: "Dress",
        price: 89.99,
        image: "https://dummyimage.com/200x200/ddd/000&text=Dress",
      },
      {
        name: "Wristwatch",
        price: 129.99,
        image: "https://dummyimage.com/200x200/ddd/000&text=Wristwatch",
      },
      {
        name: "Handbag",
        price: 69.99,
        image: "https://dummyimage.com/200x200/ddd/000&text=Handbag",
      },
      {
        name: "Scarf",
        price: 19.99,
        image: "https://dummyimage.com/200x200/ddd/000&text=Scarf",
      },
    ],
  },
  {
    category: "Home Furniture",
    items: [
      { name: "Sofa", price: 59.99, image: "./assets/sofa.jpg" },
      { name: "Dining Set", price: 89.99, image: "./assets/dining.jpg" },
      {
        name: "Chair",
        price: 89.99,
        image: "https://placehold.co/200x200?text=Chair",
      },
      {
        name: "Bed",
        price: 999.99,
        image: "https://placehold.co/200x200?text=Bed",
      },
      {
        name: "Cupboard",
        price: 399.99,
        image: "https://placehold.co/200x200?text=Cupboard",
      },
      {
        name: "Lamp",
        price: 59.99,
        image: "https://placehold.co/200x200?text=Lamp",
      },
      {
        name: "Bookshelf",
        price: 149.99,
        image: "https://placehold.co/200x200?text=Bookshelf",
      },
      {
        name: "Desk",
        price: 299.99,
        image: "https://placehold.co/200x200?text=Desk",
      },
      {
        name: "Wardrobe",
        price: 799.99,
        image: "https://placehold.co/200x200?text=Wardrobe",
      },
      {
        name: "Coffee Table",
        price: 199.99,
        image: "https://placehold.co/200x200?text=Coffee+Table",
      },
    ],
  },
];

function renderProducts() {
  const productsContainer = document.querySelector(".products");
  if (!productsContainer) return;

  productsContainer.innerHTML = "";

  const urlParams = new URLSearchParams(window.location.search);
  const currentCategory = urlParams.get("category");

  const categoriesToRender = currentCategory
    ? products.filter(
        (cat) => cat.category.toLowerCase() === currentCategory.toLowerCase()
      )
    : products;

  if (categoriesToRender.length === 0) {
    productsContainer.innerHTML = "<p>No products found.</p>";
    return;
  }

  categoriesToRender.forEach((category) => {
    const categoryDiv = document.createElement("div");
    categoryDiv.classList.add("product-category");

    const categoryTitle = document.createElement("h2");
    categoryTitle.textContent = category.category;
    categoryDiv.appendChild(categoryTitle);

    const productList = document.createElement("div");
    productList.classList.add("product-list");

    const itemsToDisplay = currentCategory
      ? category.items
      : category.items.slice(0, 5);

    itemsToDisplay.forEach((product) => {
      const productItem = document.createElement("div");
      productItem.classList.add("product-item");

      productItem.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <p>${product.name}</p>
        <span>$${product.price.toFixed(2)}</span>
        <button class="add-to-cart" onclick="addToCart('${product.image}', '${
        product.name
      }', ${product.price})">Add to Cart</button>
      `;

      productList.appendChild(productItem);
    });

    categoryDiv.appendChild(productList);
    productsContainer.appendChild(categoryDiv);
  });
}

document.addEventListener("DOMContentLoaded", renderProducts);
