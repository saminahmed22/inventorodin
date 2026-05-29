// Listener for content type selector
const productListBtn = document.querySelector(".productsBtn");
productListBtn.addEventListener("click", (e) => {
  window.location.href = `/`;
});

const suppliersListBtn = document.querySelector(".supplierBtn");
suppliersListBtn.addEventListener("click", (e) => {
  window.location.href = "/suppliers";
});

const categoryBtns = document.querySelectorAll(".categoryCard");

categoryBtns.forEach((button) => {
  button.addEventListener("click", (e) => {
    const categoryID = e.currentTarget.dataset.categoryId;
    window.location.href = `/category/${categoryID}`;
  });
});

const productCards = document.querySelectorAll(".productCard");

productCards.forEach((productCard) => {
  productCard.addEventListener("click", (e) => {
    const target = e.target;
    const productID = productCard.dataset.productId;

    if (target.closest("button")?.classList.contains("productEditBtn")) {
      window.location.href = `edit_product/${productID}`;
    } else if (
      target.closest("button")?.classList.contains("productDeleteBtn")
    ) {
      window.location.href = `delete_product/${productID}`;
    } else {
      window.location.href = `/product/${productID}`;
    }
  });
});

// Add product
const addProductBtn = document.querySelector(".createBtnproductsList");
addProductBtn?.addEventListener("click", (e) => {
  window.location.href = `/new_product`;
});

// Add category
const addCategoryBtn = document.querySelector(".addCategoryBtn");
addCategoryBtn?.addEventListener("click", (e) => {
  window.location.href = `/new_category`;
});

const categoryList = document.querySelector(".categoryList");

if (categoryList) {
  categoryList.addEventListener("click", (e) => {
    const button = e.target.closest("button");

    if (!button) return;

    // Edit category
    if (button.classList.contains("categoryEditBtn")) {
      const categoryID = button.dataset.categoryId;

      window.location.href = `/edit_category/${categoryID}`;
    }

    // Delete category
    if (button.classList.contains("categoryDeleteBtn")) {
      const categoryID = button.dataset.categoryId;
      window.location.href = `/delete_category/${categoryID}`;
    }
  });
}

// Add supplier
const addSupplierBtn = document.querySelector(".createBtnsuppliersList");
addSupplierBtn?.addEventListener("click", (e) => {
  window.location.href = `/new_supplier`;
});

// Edit supplier
const editSupplierBtns = document.querySelectorAll(".supplierEditBtn");

editSupplierBtns.forEach((button) => {
  button.addEventListener("click", (e) => {
    const supplierID = e.currentTarget.dataset.supplierId;
    window.location.href = `edit_supplier/${supplierID}`;
  });
});

// Delete supplier

const DeleteSupplierBtns = document.querySelectorAll(".supplierDeleteBtn");

DeleteSupplierBtns.forEach((button) => {
  button.addEventListener("click", (e) => {
    const supplierID = e.currentTarget.dataset.supplierId;
    window.location.href = `delete_supplier/${supplierID}`;
  });
});
