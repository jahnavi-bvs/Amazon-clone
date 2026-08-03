const buttons = document.querySelectorAll(".btn");
const cartItemsDiv = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");

let cart = {};

// ADD TO CART
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const productName = btn.parentElement.querySelector("h3").innerText;
    const price = Number(btn.dataset.price);

    if (cart[productName]) {
      cart[productName].qty++;
    } else {
      cart[productName] = {
        qty: 1,
        price: price
      };
    }

    updateCart();
  });
});

// UPDATE CART UI
function updateCart() {
  cartItemsDiv.innerHTML = "";
  let totalCount = 0;
  let grandTotal = 0;

  for (let item in cart) {
    const itemTotal = cart[item].qty * cart[item].price;

    totalCount += cart[item].qty;
    grandTotal += itemTotal;

    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <strong>${item}</strong><br>
        Price: ₹${cart[item].price}<br>
        Qty: ${cart[item].qty}<br>
        Item Total: ₹${itemTotal}<br>
        <button onclick="changeQty('${item}', 1)">+</button>
        <button onclick="changeQty('${item}', -1)">-</button>
        <button onclick="removeItem('${item}')">Remove</button>
      </div>
    `;
  }

  cartItemsDiv.innerHTML += `
    <h3>Total: ₹${grandTotal}</h3>
  `;

  cartCount.innerText = `(${totalCount})`;
}

// CHANGE QUANTITY
function changeQty(item, change) {
  cart[item].qty += change;

  if (cart[item].qty <= 0) {
    delete cart[item];
  }

  updateCart();
}

// REMOVE ITEM
function removeItem(item) {
  delete cart[item];
  updateCart();
}

// TOGGLE CART
document.querySelector(".nav-cart").addEventListener("click", toggleCart);

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
}
