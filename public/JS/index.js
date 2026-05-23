// Listener for content type selector
const suppliersListBtn = document.querySelector(".supplierBtn");
suppliersListBtn.addEventListener("click", (e) => {
  window.location.href = "/suppliers";
});

const productListBtn = document.querySelector(".productsBtn");
productListBtn.addEventListener("click", (e) => {
  window.location.href = "/";
});

const categoryBtns = document.querySelectorAll(".categoryCard");

categoryBtns.forEach((button) => {
  button.addEventListener("click", (e) => {
    const categoryID = e.currentTarget.dataset.categoryId;
    window.location.href = `/category/${categoryID}`;
  });
});

const modal = document.querySelector(".modal");

const modalBtn = document.querySelector(".createBtn");
const modalCloseBtn = document.querySelector(".modalClose");

modalBtn.addEventListener("click", () => {
  modal.showModal();
});

modalCloseBtn.addEventListener("click", () => {
  modal.close();
});
