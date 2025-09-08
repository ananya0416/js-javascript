// Greet user with name
document.getElementById("greetBtn").addEventListener("click", function () {
  const name = document.getElementById("nameInput").value;
  const greeting = document.getElementById("greeting");
  greeting.innerText = name ? `Welcome to BakeCake, ${name}!` : "Welcome to BakeCake!";
});

// Change background color
document.getElementById("bgBtn").addEventListener("click", function () {
  document.body.style.backgroundColor = "#ffe4e1";
});

// Toggle message visibility
document.getElementById("toggleBtn").addEventListener("click", function () {
  const msg = document.getElementById("message");
  msg.style.display = msg.style.display === "none" ? "block" : "none";
});

// Hover effect on logo
document.querySelector(".logo").addEventListener("mouseover", function () {
  console.log("You hovered over the BakeCake logo!");
});

document.getElementById("greetBtn")?.addEventListener("click", function () {
  alert("Hello there! Welcome to BakeCake 🍰");
});