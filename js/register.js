var Registered = [
  { username: "Mohand", email: "mohand@gmail.com", password: "Mohand123c" },
  { username: "Walaa", email: "walaa@gmail.com", password: "Walaa123" },
  { username: "Ameen", email: "ameen@gmail.com", password: "Ameen123" },
  { username: "Menna", email: "menna@gmail.com", password: "Menna123" },
  { username: "Shaza", email: "shaza@gmail.com", password: "Shaza123" },
];

var registerForm = document.getElementById("registerForm");
var msg = document.getElementById("msg");

var notyf = new Notyf({
  duration: 2000,
  position: { x: "center", y: "top" },
  dismissible: true,
});

registerForm.addEventListener("submit", function (e) {
  e.preventDefault();
  var username = document.querySelector("#username").value.trim();
  var email = document.querySelector("#email").value.trim();
  var password = document.querySelector("#password").value.trim();
  register(username, email, password);
});

function storeInLocalStorage() {
  localStorage.setItem("RegisterdUsers", JSON.stringify(Registered));
}
storeInLocalStorage();

function register(username, email, password) {
  Registered = JSON.parse(localStorage.getItem("RegisterdUsers"));

  let passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$!%*?&])[A-Za-z\d@#$!%*?&]{8,}$/;
  if (!passwordRegex.test(password)) {
    msg.innerText =
      "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character.";
    return;
  }

  var newUser = {
    username: username,
    email: email,
    password: password,
  };

  Registered.push(newUser);
  storeInLocalStorage();
  notyf.success("Register successful! Redirecting to Login...");

  setTimeout(function () {
    window.location.href = "login.html";
  }, 2000);
}
