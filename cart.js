function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartCountElement = document.getElementById("cart-count");
  if (cartCountElement) {
    cartCountElement.textContent = cart.length;
  }
}

function showCartToast(message, type = "add") {
  const toast = document.getElementById("cart-toast");
  toast.textContent = message;

  if (type === "remove") {
    toast.classList.add("removed");
  } else {
    toast.classList.remove("removed");
  }

  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

function addToCart(productImage, productName, productPrice) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let product = { image: productImage, name: productName, price: productPrice };
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  console.log("Added to cart");
  updateCartCount();
  showCartToast("Added to Cart !", "add");
}

function displayCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  if (!cartItemsContainer || !cartTotal) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cartItemsContainer.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    let listItem = document.createElement("li");
    listItem.innerHTML = `
            <img src="${item.image}" alt="${
      item.name
    }" width="150px" height="100px"> ${item.name} - $${item.price.toFixed(2)}

            <button class="remove-item" onclick="removeFromCart(${index})">Remove</button>
        `;
    cartItemsContainer.appendChild(listItem);
    total += item.price;
  });

  cartTotal.textContent = total.toFixed(2);
  updateCartCount();
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  showCartToast("Removed from Cart !", "remove");
}

function clearCart() {
  localStorage.removeItem("cart");
  displayCart();
  showCartToast("Cart is cleared !", "clear");
}

function checkout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length > 0) {
    localStorage.removeItem("cart");
    displayCart();
    showCartToast("Checking out !", "checkout");
  } else {
    showCartToast("Cart is Empty !", "empty");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  displayCart();
});
