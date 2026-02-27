const ordersList = document.getElementById("orders");
document.addEventListener("DOMContentLoaded", function () {
  const payBtn = document.querySelector(".pay");
  const orderModal = document.querySelector(".ordermodal");
  const deliveryDetails = document.querySelector(".deliverydetails");
  
  const maindetails = document.querySelector(".maindetails");
  
  const mainpayment = document.querySelector(".mainpayment");
  
  const paymentModal = document.querySelector(".paymentmodal");
  const orderPlaced = document.querySelector(".orderplaced");
  const listSection = document.querySelector(".list");
  const checkoutBtn = document.querySelector(".checkout");
  const deliveryBtn = document.querySelector(".delivery");
  const submitDelivery = document.querySelector(".submit");
  const tpBtn = document.querySelector(".tp");
  
  const subtotalEl = document.getElementById("subtotal");
  const totalEl = document.getElementById("totalprice");
  const hamburger = document.querySelector(".hamburger")
const mobilenav = document.querySelector(".mobile-nav")
const login2 = document.querySelector(".login2")
 document.querySelector(".login").addEventListener("click", function() {
      window.location.href = "/pages/signin.html";
  });
 document.querySelector(".login2").addEventListener("click", function() {
      window.location.href = "/pages/signin.html";
  });
  hamburger.addEventListener("click", function () {
  mobilenav.classList.toggle("active");
});
  // Get current user
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
 document.querySelector(".login").addEventListener("click", function() {
      window.location.href = "/pages/signin.html";
  });
  if (currentUser && currentUser.cart.length > 0) {
    listSection.style.display = "block";
    ordersList.innerHTML = ""; // clear any default

    currentUser.cart.forEach((item) => {
      const li = document.createElement("li");

      li.innerHTML = `
      <div class="foodimg"><img src="${item.image}" alt="" /></div>
      <div class="fulldetails">
        <div class="discription">
          <h3>${item.name}</h3>
          <p>${item.description}</p>
        </div>
        <div class="amt">
          <button class="plus"><img src="/icons8-plus-24 (2).png" /></button>
          <h2>${item.quantity}</h2>
          <button class="minus"><img src="/icons8-minus-24.png" alt="" /></button>
        </div>
        <div class="prices">
          <h3 class="price">${item.price}</h3>
          <button class="remove"> <img src="/icons8-x-48.png" alt="" /></button>
        </div>
      </div>
    `;

      ordersList.appendChild(li);

      // Handle plus, minus, remove buttons
      const plusBtn = li.querySelector(".plus");
      const minusBtn = li.querySelector(".minus");
      const removeBtn = li.querySelector(".remove");
      const qtyDisplay = li.querySelector("h2");

      plusBtn.addEventListener("click", () => {
        item.quantity++;
        qtyDisplay.textContent = item.quantity;
        updateCart();
      });

      minusBtn.addEventListener("click", () => {
        if (item.quantity > 1) item.quantity--;
        qtyDisplay.textContent = item.quantity;
        updateCart();
      });

      removeBtn.addEventListener("click", () => {
        currentUser.cart = currentUser.cart.filter((i) => i.id !== item.id);
        li.remove();
        updateCart();
      });
    });

    // Save updated cart
    function updateCart() {
      // Update localStorage for currentUser
      localStorage.setItem("currentUser", JSON.stringify(currentUser));

      // Update in users array
      let users = JSON.parse(localStorage.getItem("users")) || [];
      const userIndex = users.findIndex((u) => u.id === currentUser.id);
      users[userIndex] = currentUser;
      localStorage.setItem("users", JSON.stringify(users));
    }
  } else {
    ordersList.innerHTML = "<p>Your cart is empty</p>";
    // listSection.style.display = "none";
  }

  let deliverySelected = false;

  const DELIVERY_FEE = 3000;
  const SERVICE_FEE = 200;
  const TAX = 0;

  // 🧠 CALCULATE SUBTOTAL
  function calculateSubtotal() {
    const items = document.querySelectorAll("#orders li");
    let subtotal = 0;

    items.forEach((item) => {
      const priceText = item.querySelector(".price").textContent;
      const qty = parseInt(item.querySelector(".amt h2").textContent);

      const price = parseInt(priceText.replace("#", ""));
      subtotal += price * qty;
    });

    return subtotal;
  }

  // 🧠 UPDATE TOTALS
  function updateTotals() {
    const subtotal = calculateSubtotal();
    const total = subtotal + DELIVERY_FEE + SERVICE_FEE + TAX;

    subtotalEl.textContent = "#" + subtotal;
    totalEl.textContent = "#" + total;

    tpBtn.textContent = "Pay #" + total;
  }

  updateTotals();

  // ➕ PLUS BUTTON
  document.addEventListener("click", function (e) {
    if (e.target.closest(".plus")) {
      const qtyEl = e.target.closest(".amt").querySelector("h2");
      qtyEl.textContent = parseInt(qtyEl.textContent) + 1;
      updateTotals();
    }
  });

  // ➖ MINUS BUTTON
  document.addEventListener("click", function (e) {
    if (e.target.closest(".minus")) {
      const qtyEl = e.target.closest(".amt").querySelector("h2");
      let qty = parseInt(qtyEl.textContent);

      if (qty > 1) {
        qtyEl.textContent = qty - 1;
        updateTotals();
      }
    }
  });

  // ❌ REMOVE ITEM
  document.addEventListener("click", function (e) {
    if (e.target.closest(".remove")) {
      e.target.closest("li").remove();
      updateTotals();
    }
  });

  function showError(message, container) {
    if (!container) return;
  let error = container.querySelector(".error-message");

  if (!error) {
    error = document.createElement("p");
    error.classList.add("error-message");
    error.style.color = "red";
    error.style.marginTop = "10px";
    error.style.fontSize = "15px";
    container.appendChild(error);
  }

  error.textContent = message;
}

// Clear error
function clearError(container) {
  const error = container.querySelector(".error-message");
  if (error) error.remove();
}
  // 🧾 PAY → OPEN ORDER SUMMARY
  payBtn.addEventListener("click", function () {
     clearError(listSection);
    const items = document.querySelectorAll("#orders li");

    if (items.length === 0) {
      showError("Your cart is empty.", listSection)
      return;
    }
    listSection.style.display = "none";
    orderModal.style.display = "flex";
  });

  // 🚚 DELIVERY SELECT
  deliveryBtn.addEventListener("click", function () {
    deliverySelected = true;

    orderModal.style.display = "none";
    deliveryDetails.style.display = "flex";
  });

  // 🧾 CHECKOUT
  checkoutBtn.addEventListener("click", function () {
    orderModal.style.display = "none";
    paymentModal.style.display = "flex";
  });

  // 📦 SUBMIT DELIVERY DETAILS
  submitDelivery.addEventListener("click", function () {
      clearError(maindetails);
      const time = document.getElementById("time");
  const phone = document.getElementById("phone");
  const address = document.querySelector(".address");
  // const instruction = document.querySelector(".instruction");

  //  clearError(); 

  if (!time.value.trim() || !phone.value.trim() || !address.value.trim()) {
    showError("Please fill in all delivery details.", maindetails)
    return;
  }

  if (phone.value.length < 10) {
    showError("Please enter a valid phone number.", maindetails)
    return;
  }
    deliveryDetails.style.display = "none";
    paymentModal.style.display = "flex";
  });


  // 💳 FINAL PAY
  tpBtn.addEventListener("click", function () {
    clearError(mainpayment);

   const card = document.getElementById("cardno");
  const expiry = document.getElementById("exp");
  const cvv = document.getElementById("cvv");
  const option = document.querySelector('input[name="paymentoptions"]:checked')

  if (!card.value.trim() || !expiry.value.trim() || !option.value.trim() || !cvv.value.trim()) {

    showError("Please fill in your payment details.", mainpayment)
    return;
  }

  if (card.value.length < 12) {
    showError("Invalid card number.", mainpayment);
    return;
  }

  if (cvv.value.length < 3) {
    showError("Invalid CVV.", mainpayment);
    return;
  }

    // ✅ CLEAR CART
    currentUser.cart = [];

    // Update currentUser in localStorage
    localStorage.setItem("currentUser", JSON.stringify(currentUser));

    // Update users array
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex((u) => u.id === currentUser.id);
    users[userIndex] = currentUser;
    localStorage.setItem("users", JSON.stringify(users));

    // Clear UI list
    ordersList.innerHTML = "";
    listSection.style.display = "none";

    // Reset totals
    subtotalEl.textContent = "#0";
    totalEl.textContent = "#0";
    tpBtn.textContent = "Pay #0";

    // Show order placed
    paymentModal.style.display = "none";
    orderPlaced.style.display = "flex";
  });
});
