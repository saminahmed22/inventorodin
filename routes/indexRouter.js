const { Router } = require("express");
const indexRouter = Router();

const indexController = require("../controllers/indexController");
const productController = require("../controllers/productController");
const supplierController = require("../controllers/supplierController");
const categoryController = require("../controllers/categoryController");
const searchController = require("../controllers/searchController");

// Routes
indexRouter.get("/", indexController.fetchHomePageData);
indexRouter.get("/suppliers", supplierController.getAllSuppliers);
indexRouter.get("/search", searchController.getSearchResult);
indexRouter.get("/category/:id", (req, res) => {
  if (req.params.id === "all") {
    res.redirect("/");
  } else {
    productController.getDataByCategory(req, res);
  }
});

module.exports = indexRouter;
