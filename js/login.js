var msg = document.getElementById("msg");
var notyf = new Notyf({
  duration: 2000,
  position: { x: "center", y: "top" },
  dismissible: true,
});
function login(email, password) {
  var users = JSON.parse(localStorage.getItem("RegisterdUsers")) || [];
  var user = users.find(function (u) {
    return u.email === email && u.password === password;
  });

  if (user) {
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    notyf.success("Login successful! Redirecting to homepage...");

    setTimeout(() => {
      window.location.href = "index.html";
    }, 2000);
  } else {
    notyf.error("Invalid Email Or Password.");
  }
}

var loginform = document.getElementById("loginform");

loginform.addEventListener("submit", function (e) {
  e.preventDefault();
  var email = document.querySelector("#loginEmail").value.trim();
  var password = document.querySelector("#loginPassword").value.trim();
  login(email, password);
});
