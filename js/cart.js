var CartProducts = [];
var TotalPrice = 0;
var notyf = new Notyf({
  duration: 2000,
  position: { x: "center", y: "top" },
  dismissible: true,
});
function getCartDataFromLocalStorage() {
  CartProducts = JSON.parse(localStorage.getItem("Cart"));
}

function displayCartData() {
  getCartDataFromLocalStorage();
  var containerCartBoxes = document.getElementById("cartScroll");
  if (!containerCartBoxes) return;
  containerCartBoxes.innerHTML = "";

  if (CartProducts.length === 0) {
    containerCartBoxes.innerHTML = `<h1 class="empty-cart-msg">Your cart is empty.</h1>`;
    return;
  }
  CartProducts.forEach((ele) => {
    containerCartBoxes.innerHTML += `<div class="cart-card" id="cart-card">
            <div class="cardleft">
              <div class="cardphot">
                <img src="${ele.image}" alt="Product" />
              </div>
              <div class="cardtitle">
                <h3 class="card-name">${ele.title}</h3>
                <p class="content-card">
                  ${ele.category}
                </p>
                <p class="card-price"><span class="card-price-span">Price:</span>${ele.price}$</p>
                <p class="card-rate"><span class="card-rate-span">Rate:</span>${ele.rating.rate}<i class="fa-solid fa-star"></i></p>
              </div>
            </div>
            <div class="card-info">
              <div class="cart-qty">
                <button title="Minus" onclick="minusCountProudct(${ele.id})"><i class="fa-solid fa-minus"></i></button>
                <span class="span-count">${ele.quantity}</span>
                <button title="Plus" onclick="plusCountProudct(${ele.id})"><i class="fa-solid fa-plus"></i></button>
              </div>

              <button title="Delete" class="remove-btn" onclick="delFromCart(${ele.id})">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>`;
  });
}
displayCartData();

function UpdateCartLocalStorage() {
  localStorage.setItem("Cart", JSON.stringify(CartProducts));
}

function delFromCart(id) {
  CartProducts = CartProducts.filter((item) => item.id !== id);
  notyf.success("Product removed from cart");
  UpdateCartLocalStorage();
  displayCartData();
  CalculateTotalCartPrice();
}

function plusCountProudct(id) {
  var targetProduct = CartProducts.find((item) => item.id == id);
  console.log(targetProduct);
  targetProduct.quantity += 1;
  UpdateCartLocalStorage();
  displayCartData();
  CalculateTotalCartPrice();
}

function minusCountProudct(id) {
  var targetProduct = CartProducts.find((item) => item.id == id);
  if (targetProduct.quantity <= 1) {
    delFromCart(targetProduct.id);
  } else {
    targetProduct.quantity -= 1;
    UpdateCartLocalStorage();
    displayCartData();
    CalculateTotalCartPrice();
  }
}

function CalculateTotalCartPrice() {
  getCartDataFromLocalStorage();
  TotalPrice = CartProducts.reduce((acc, curr) => {
    return acc + curr.price * curr.quantity;
  }, 0);
  var totalPriceSpan = document.getElementById("total");
  totalPriceSpan.innerHTML = TotalPrice + "$";
}
CalculateTotalCartPrice();

function logout() {
  localStorage.removeItem("loggedInUser");
  localStorage.removeItem("Cart");
  notyf.success("Logged out successfully! Redirecting to Login...");
  setTimeout(function () {
    window.location.href = "login.html";
  }, 2000);
}

var logoutBtn = document.querySelector(".logout");
if (logoutBtn) {
  logoutBtn.addEventListener("click", logout);
}

function WellcomeUser() {
  var userNameDisplay = document.querySelector(".wellcoming");
  var loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser) {
    userNameDisplay.style.display = "none";
  } else {
    userNameDisplay.style.display = "flex";
    var usernameSpan = document.getElementById("username-display-span");
    usernameSpan.innerText = loggedInUser.username;
  }
}
WellcomeUser();

function checkOut() {
  var checkBtn = document.querySelector(".checkout-btn");
  checkBtn.onclick = () => {
    if (CartProducts.length != 0) {
      notyf.success("Payment Successful!..");
    } else {
      notyf.error("Your Cart is Empty");
    }
  };
}
checkOut();
