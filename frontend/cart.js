function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let html = "";

  cart.forEach((item, index) => {
    html += `
      <div class="product">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>

        <button onclick="removeItem(${index})">
          Remove ❌
        </button>
      </div>
    `;
  });

  document.getElementById("cartItems").innerHTML = html;
}

// REMOVE ITEM
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  loadCart();
}

// CALCULATE TOTAL
function getTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price, 0);
}

// CHECKOUT FUNCTION
async function checkout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  const user = JSON.parse(localStorage.getItem("user")); // optional

  const order = {
    userId: user ? user.id : "guest",
    products: cart.map(item => ({
      productId: item._id,
      name: item.name,
      price: item.price,
      quantity: 1
    })),
    totalAmount: getTotal(cart)
  };

  const res = await fetch("http://localhost:5000/api/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(order)
  });

  const data = await res.json();

  alert("Order placed successfully 🎉");

  localStorage.removeItem("cart");

  loadCart();
}

// CLEAR CART
function clearCart() {
  localStorage.removeItem("cart");
  loadCart();
}

loadCart();