const { Router } = require("express");
const indexRouter = Router();

const indexController = require("../controllers/indexController");
const productController = require("../controllers/productController");
const supplierController = require("../controllers/supplierController");
const categoryController = require("../controllers/categoryController");
const searchController = require("../controllers/searchController");

const productValidator = require("../validators/productValidator");
const categoryValidator = require("../validators/categoryValidator");
const supplierValidator = require("../validators/supplierValidator");

// Routes
indexRouter.get("/", indexController.fetchHomePageData);
indexRouter.get("/suppliers", supplierController.getAllSuppliers);
indexRouter.get("/search", searchController.getSearchResult);
indexRouter.get("/category/:id", productController.getDataByCategory);
indexRouter.get("/product/:id", productController.getProductPageData);

// product Routes
indexRouter.get("/new_product", productController.renderNewProductForm);
indexRouter.post(
  "/new_product",
  productValidator.validate,
  productController.addNewProduct,
);
indexRouter.get("/edit_product/:id", productController.renderEditProductForm);
indexRouter.post(
  "/edit_product/:id",
  productValidator.validate,
  productController.submitEditProduct,
);
indexRouter.get("/delete_product/:id", productController.deleteProduct);

// Supplier Routes
indexRouter.get("/new_supplier", supplierController.renderNewSupplierForm);
indexRouter.post(
  "/new_supplier",
  supplierValidator.validate,
  supplierController.addNewSupplier,
);
indexRouter.get(
  "/edit_supplier/:id",
  supplierController.renderEditSupplierForm,
);
indexRouter.post(
  "/edit_supplier/:id",
  supplierValidator.validate,
  supplierController.submitEditSupplier,
);
indexRouter.get("/delete_supplier/:id", supplierController.deleteSupplier);

// Category Routes
indexRouter.get("/new_category", categoryController.renderNewCategoryForm);
indexRouter.post(
  "/new_category",
  categoryValidator.validate,
  categoryController.addNewCategory,
);

indexRouter.get(
  "/edit_category/:id",
  categoryController.renderEditCategoryForm,
);
indexRouter.post(
  "/edit_category/:id",
  categoryValidator.validate,
  categoryController.submitEditCategory,
);
indexRouter.get("/delete_category/:id", categoryController.deleteCategory);

module.exports = indexRouter;
