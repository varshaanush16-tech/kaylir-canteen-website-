document.addEventListener("DOMContentLoaded", function () {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuItems = document.querySelectorAll(".menu-item");
  const inquiryForm = document.querySelector("#inquiry-form");
  const formStatus = document.querySelector("#form-status");

  if (filterButtons.length > 0 && menuItems.length > 0) {
    for (let i = 0; i < filterButtons.length; i++) {
      filterButtons[i].addEventListener("click", function (e) {
        const selectedCategory = e.currentTarget.getAttribute("data-category");

        for (let j = 0; j < filterButtons.length; j++) {
          filterButtons[j].classList.remove("active");
        }
        e.currentTarget.classList.add("active");

        for (let k = 0; k < menuItems.length; k++) {
          const itemCategory = menuItems[k].getAttribute("data-category");
          if (selectedCategory === "all" || itemCategory === selectedCategory) {
            menuItems[k].classList.remove("hidden-item");
          } else {
            menuItems[k].classList.add("hidden-item");
          }
        }
      });
    }
  }

  if (inquiryForm && formStatus) {
    inquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const nameValue = document.querySelector("#customer-name").value.trim();
      const phoneValue = document.querySelector("#customer-phone").value.trim();
      const detailsValue = document
        .querySelector("#order-details")
        .value.trim();

      if (nameValue === "" || phoneValue === "" || detailsValue === "") {
        formStatus.innerText =
          "Please fill out your name, phone number, and order details.";
        return;
      }

      formStatus.innerText =
        "Thanks, " +
        nameValue +
        "! Your inquiry note is ready—you can also call +91 98765 43210 to confirm timings.";
      inquiryForm.reset();
    });
  }
});
