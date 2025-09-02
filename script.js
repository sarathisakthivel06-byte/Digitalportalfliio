// ============================
// Profile Picture Upload
// ============================
document.getElementById("uploadBtn").addEventListener("change", previewPhoto);

function previewPhoto(event) {
  var reader = new FileReader();
  reader.onload = function () {
    var output = document.getElementById("profilePic");
    output.src = reader.result;
  };
  reader.readAsDataURL(event.target.files[0]);
}


// ============================
// Mobile Navigation (Hamburger Menu)
// ============================

// Create hamburger button dynamically
const nav = document.querySelector("nav");
const hamburger = document.createElement("button");
hamburger.innerHTML = "☰";
hamburger.id = "hamburger";
hamburger.style.display = "none"; // hidden on large screens
hamburger.style.fontSize = "24px";
hamburger.style.background = "transparent";
hamburger.style.color = "white";
hamburger.style.border = "none";
hamburger.style.cursor = "pointer";

// Insert hamburger before nav links
nav.parentNode.insertBefore(hamburger, nav);

// Toggle navigation visibility
hamburger.addEventListener("click", () => {
  nav.classList.toggle("show");
});

// Responsive behavior (show/hide hamburger)
function checkScreenSize() {
  if (window.innerWidth <= 768) {
    hamburger.style.display = "block";
    nav.style.display = "none"; // hide menu initially
  } else {
    hamburger.style.display = "none";
    nav.style.display = "block";
  }
}

window.addEventListener("resize", checkScreenSize);
window.addEventListener("load", checkScreenSize);