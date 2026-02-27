  const foods = document.querySelectorAll(".food");
const specialCards = document.querySelectorAll(".specials");
const modal = document.getElementById("foodModal");
const closeModal = document.getElementById("closeModal");
const container = document.querySelector(".container");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalDescription = document.getElementById("modalDescription");
const hamburger = document.querySelector(".hamburger")
const mobilenav = document.querySelector(".mobile-nav")
const login2 = document.querySelector(".login2")
 document.querySelector(".login").addEventListener("click", function() {
      window.location.href = "/pages/signin.html";
  });
 document.querySelector(".login2").addEventListener("click", function() {
      window.location.href = "/pages/signin.html";
  }
)
  foods.forEach(food => {
    food.addEventListener("click", function () {
      window.location.href = "/pages/explore.html";
    });
  });
  // Get all specials and modal elements

// Loop through each special card
specialCards.forEach(card => {
  card.addEventListener("click", function () {

    // Get info from clicked card
    const image = card.querySelector("img").src;
    const title = card.querySelector("h4").textContent;
    const description = card.querySelector("p").textContent;
    const price = card.querySelector(".value").textContent;

    // Inject into modal
    modalImage.src = image;
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    modalPrice.textContent = price;

    // Show modal
    modal.classList.add("active");
    container.style.display = "none";
  });
});

// Close modal when clicking X
closeModal.addEventListener("click", function () {
  modal.classList.remove("active");
  container.style.display = "flex";
});

// Close when clicking outside modal content
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});
hamburger.addEventListener("click", function () {
  mobilenav.classList.toggle("active");
});

const cartButtons = document.querySelectorAll(".cart");

cartButtons.forEach(button => {
  button.addEventListener("click", function (e) {

    e.stopPropagation(); // prevents card click events

    const card = button.closest(".specials");

    const image = card.querySelector("img").src;
    const title = card.querySelector("h4").textContent;
    const description = card.querySelector(".specialwriting p").textContent;
    const price = card.querySelector(".value").textContent;

    let currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
      alert("Please login first.");
      window.location.href = "/signin.html";
      return;
    }

    const item = {
      id: Date.now(),
      name: title,
      description: description,
      image: image,
      price: price,
      quantity: 1
    };

    currentUser.cart = currentUser.cart || [];

    // Check if item already exists
    const existingItem = currentUser.cart.find(i => i.name === title);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentUser.cart.push(item);
    }

    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    // update users array too
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);
    users[userIndex] = currentUser;
    localStorage.setItem("users", JSON.stringify(users));

    alert("Added to cart successfully!");

  });
});