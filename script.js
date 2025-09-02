
// Popup form functionality
document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("orderFormPopup");
  const openButtons = document.querySelectorAll(".openOrderForm");
  const closeButton = document.getElementById("closeForm");
  const form = document.getElementById("formElement");
  const confirmation = document.getElementById("confirmation");

  openButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      popup.classList.add("active");
      form.style.display = "block";
      confirmation.style.display = "none";
    });
  });

  closeButton.addEventListener("click", () => {
    popup.classList.remove("active");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.style.display = "none";
    confirmation.style.display = "block";
  });
});
