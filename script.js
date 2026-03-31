const products = [
  { id: 1, name: "Phone", price: 15000 },
  { id: 2, name: "Laptop", price: 50000 },
  { id: 3, name: "Headphones", price: 2000 },
  { id: 4, name: "Shoes", price: 3000 }
];

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function displayProducts() {
  const list = document.getElementById("product-list");

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button class="add" onclick="addToCart(${p.id})">Add</button>
    `;

    list.appendChild(div);
  });
}

function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if (item) {
    item.qty += 1;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCart();
}

function increaseQty(id) {
  const item = cart.find(p => p.id === id);
  item.qty++;
  saveCart();
  updateCart();
}

function decreaseQty(id) {
  const item = cart.find(p => p.id === id);

  if (item.qty > 1) {
    item.qty--;
  } else {
    cart = cart.filter(p => p.id !== id);
  }

  saveCart();
  updateCart();
}

function removeItem(id) {
  cart = cart.filter(p => p.id !== id);
  saveCart();
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const total = document.getElementById("total");

  cartItems.innerHTML = "";
  let sum = 0;

  cart.forEach(item => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${item.name} - ₹${item.price} x ${item.qty}
      <br>
      <button class="qty" onclick="increaseQty(${item.id})">+</button>
      <button class="qty" onclick="decreaseQty(${item.id})">-</button>
      <button class="remove" onclick="removeItem(${item.id})">Remove</button>
    `;

    cartItems.appendChild(li);
    sum += item.price * item.qty;
  });

  total.textContent = sum;
}

// Initial load
displayProducts();
updateCart();