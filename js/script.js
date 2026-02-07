var allData = [];
var CartData = [];

const swiper = new Swiper(".swiper", {
  slidesPerView: 1,
  centeredSlides: true,
  spaceBetween: 50,
  loop: true,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

var notyf = new Notyf({
  duration: 2000,
  position: { x: "center", y: "top" },
  dismissible: true,
});

window.onload = function () {
  if(localStorage.getItem("Products")){
    getDataFromLocalStorage()
    displayData()

  }else {

    getDataFromApi();
  }
  getCartItemsFromLocalStorage();
  addToCartNav();
  updateLengthCart();

  if (document.getElementById("prodDetails")) {
    var productId = localStorage.getItem("productid");
    if (productId) {
      getProductDetails(productId);
    }
  }
};

function getDataFromApi() {
  var xhr = new XMLHttpRequest();
  xhr.open("GET", "https://fakestoreapi.com/products");
  xhr.onreadystatechange = () => {
    if (xhr.readyState == 4 && xhr.status == 200) {
      storeDataInLocalStorage(xhr.response);
      getDataFromLocalStorage();
      displayData();
    }
  };
  xhr.send();
}

function storeDataInLocalStorage(Data) {
  localStorage.setItem("Products", Data);
}

function getDataFromLocalStorage() {
  allData = JSON.parse(localStorage.getItem("Products"));
}

function displayData() {
  var productContainer = document.getElementById("products-container");
  if (!productContainer) return;

  allData?.forEach((ele) => {
    var box = document.createElement("div");
    box.className = "box";

    box.innerHTML = `
      <div class="photo">
        <img src="${ele.image}" alt="" />
      </div>
      <div class="info">
        <h3 class="product-title">${ele.title.slice(0, 25)}...</h3>
        <div class="priceAndrate">
          <p>Price: <span>${ele.price}</span></p>
          <p>Rate: <span>${ele.rating.rate}</span></p>
        </div>
        <div class="btns">
        <button class="add-to-cart"><i class="fa-solid fa-cart-flatbed"></i> Add To Cart</button>
        <button class="details"><i class="fa-solid fa-circle-info"></i> Details</button>
        </div>
      </div>
    `;

    var detailsbtn = box.querySelector(".details");
    detailsbtn.addEventListener("click", function () {
      localStorage.setItem("productid", ele.id);
      location.href = "productDetails.html";
    });

    var addbtn = box.querySelector(".add-to-cart");
    addbtn.addEventListener("click", () => {
      if (!localStorage.getItem("loggedInUser")) {
        notyf.error("Log in to add items to the cart.");

        return;
      }
      notyf.success("Product added to cart");
      addToCartAndLocalStorage(ele);
    });

    productContainer.appendChild(box);
  });
}

function addToCartAndLocalStorage(element) {
  var existingProduct = CartData.find((ele) => ele.id == element.id);
  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    CartData.push({ ...element, quantity: 1 });
  }
  updateLengthCart();
  UpdateCartLocalStorage();
  addToCartNav();
}

function updateLengthCart() {
  var cartspan = document.getElementById("cartcount");
  cartspan.innerText = CartData.reduce((acc, curr) => {
    return acc + curr.quantity;
  }, 0);
}

function getCartItemsFromLocalStorage() {
  if (localStorage.getItem("Cart")) {
    CartData = JSON.parse(localStorage.getItem("Cart"));
  }
}

function UpdateCartLocalStorage() {
  localStorage.setItem("Cart", JSON.stringify(CartData));
}

function addToCartNav() {
  var showcartbox = document.getElementById("showcartbox");
  showcartbox.innerHTML = "";
  if (!CartData || CartData.length === 0) {
    showcartbox.innerHTML = `<h2 class="empty">Your Cart is Empty</h2>`;
  }
  CartData.forEach((ele) => {
    showcartbox.innerHTML += `<div class="cartbox">
                 <div class="photo">
                   <img src="${ele.image}" alt="" />
                   <span>${ele.title.slice(0, 10)}</span>
                 </div>
                 <div class="counter">
                   <button class="minus" onclick="minusCountProudct(${ele.id})"><i class="fa-solid fa-minus"></i></button>
                   <p>${ele.quantity}</p>
                   <button class="plus" onclick="plusCountProudct(${ele.id})"><i class="fa-solid fa-plus"></i></button>
                   <button class="del" onclick="delFromCart(${ele.id})"><i class="fa-solid fa-trash"></i></button>
                 </div>
               </div>`;
  });
}

addToCartNav();

function delFromCart(id) {
  CartData = CartData.filter((item) => item.id !== id);
  notyf.success("Product removed from cart");
  UpdateCartLocalStorage();
  updateLengthCart();
  addToCartNav();
}

function plusCountProudct(id) {
  var targetProduct = CartData.find((item) => item.id == id);
  targetProduct.quantity += 1;
  UpdateCartLocalStorage();
  updateLengthCart();
  addToCartNav();
}

function minusCountProudct(id) {
  var targetProduct = CartData.find((item) => item.id == id);
  if (targetProduct.quantity <= 1) {
    delFromCart(targetProduct.id);
  } else {
    targetProduct.quantity -= 1;
    UpdateCartLocalStorage();
    updateLengthCart();
    addToCartNav();
  }
}

function goToCartPage() {
  var cartIcon = document.getElementById("viewcart");
  cartIcon.onclick = () => {
    if (CartData.length > 0) window.location.href = "cart.html";
  };
}
goToCartPage();

function viewCartSlider() {
  var cartShopping = document.getElementById("car-shoping");
  var showcart = document.getElementById("showcart");
  cartShopping.onclick = () => {
    showcart.classList.toggle("cartActive");
  };
}
viewCartSlider();

function checkAuthStatus() {
  var authButtons = document.querySelector(".Auth");
  var logoutButton = document.querySelector(".logout");
  var isLoggedIn = localStorage.getItem("loggedInUser");
  if (isLoggedIn) {
    authButtons.style.display = "none";
    logoutButton.style.display = "block";
  } else {
    authButtons.style.display = "flex";
    logoutButton.style.display = "none";
  }
}
checkAuthStatus();

function logout() {
  var logoutButton = document.querySelector(".logout");
  logoutButton.onclick = () => {
    localStorage.removeItem("loggedInUser");
    CartData = [];
    localStorage.removeItem("Cart");
    addToCartNav();
    updateLengthCart();
    checkAuthStatus();
    WellcomeUser();
    notyf.success("Logged out successfully! Redirecting to Login...");
    setTimeout(function () {
      window.location.href = "login.html";
    }, 2000);
  };
}
logout();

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

///////////////////////////////////////// Product Details Page /////////////////////////////////////////

function getProductDetails(productId) {
  getDataFromLocalStorage();
  var prodactClick = allData.find((ele) => ele.id == productId);

  if (!prodactClick) {
    document.getElementById("prodDetails").innerHTML =
      "<p>No product found</p>";
  } else {
    disprodactDtetails(prodactClick);
  }
}

function disprodactDtetails(product) {
  var container = document.getElementById("prodDetails");
  if (!container) return;
  container.innerHTML = `<div class="photo">
        <img src="${product.image}" alt="${product.title}" />
      </div>
      <div class="info">
        <h3 class="product-title">${product.title}</h3>
        <p class="product-category">${product.category}</p>
        <p class="product-description">${product.description.slice(0, 340)}</p>
        <div class="priceAndrate">
          <p>Price: $<span>${product.price}</span></p>
          <p>Avalibale: <span>${product.rating.count}</span></p>
          <p>Rate: <i class='fa-sharp fa-solid fa-star' style='color: gold;'></i><span>${product.rating.rate}</span></p>
        </div>
        <button class="add-to-cart">Add To Cart</button>
      </div>`;
  var addbtn = container.querySelector(".add-to-cart");
  addbtn.addEventListener("click", () => {
    if (!localStorage.getItem("loggedInUser")) {
      notyf.error("Log in to add items to the cart.");
      return;
    }
    notyf.success("Product added to cart");
    getCartItemsFromLocalStorage();
    addToCartAndLocalStorage(product);
  });
}
