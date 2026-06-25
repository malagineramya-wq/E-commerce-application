const API = "http://localhost:5000/api";

// REGISTER
async function register() {
  await fetch(`${API}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: name.value,
      email: email.value,
      password: password.value
    })
  });

  alert("Registered Successfully");
}

// LOGIN
async function login() {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: loginEmail.value,
      password: loginPassword.value
    })
  });

  const data = await res.json();

  localStorage.setItem("token", data.token);

  window.location = "products.html";
}

// ADD TO CART
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to Cart 🛒");
}

// LOAD PRODUCTS
async function loadProducts() {
  const res = await fetch(`${API}/products`);
  const products = await res.json();

  let html = "";

  products.forEach(p => {
    html += `
      <div class="product">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>

        <button onclick='addToCart(${JSON.stringify(p)})'>
          Add to Cart 🛒
        </button>
      </div>
    `;
  });

  document.getElementById("products").innerHTML = html;
}

loadProducts();