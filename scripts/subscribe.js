document.addEventListener("DOMContentLoaded", () => {
  const form       = document.getElementById("subscribe-form");
  const emailInput = document.getElementById("subscribe-email");
  const btn        = document.getElementById("subscribe-btn");
  const unsubDiv   = document.getElementById("unsubscribe-container");
  const unsubBtn   = document.getElementById("unsubscribe-btn");
  const emailLabel = document.getElementById("subscribed-email");
  
  const storedEmail = localStorage.getItem("subscribedEmail");
  if (storedEmail) {
    showUnsubscribe(storedEmail);
  }
  
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  function showUnsubscribe(email) {
    form.classList.add("hidden");
    emailLabel.textContent = email;
    unsubDiv.classList.remove("hidden");
  }
  
  function showForm() {
    unsubDiv.classList.add("hidden");
    form.classList.remove("hidden");
    emailInput.value = "";
  }
  
  form.addEventListener("submit", e => {
    e.preventDefault();
    const email = emailInput.value.trim();
    if (!isValidEmail(email)) {
    alert("Please enter a valid email address.");
    return;
    }
    localStorage.setItem("subscribedEmail", email);
    showUnsubscribe(email);
  });
  
  unsubBtn.addEventListener("click", () => {
    localStorage.removeItem("subscribedEmail");
    showForm();
  });
  });
