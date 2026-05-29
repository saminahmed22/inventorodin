const db = require("../db/queires");
const Decimal = require("decimal.js");
const { body, validationResult, matchedData } = require("express-validator");

async function renderAllProducts(req, res) {
  const allProducts = await db.getAllData();

  res.render("index", { contentType: "productsList", allProducts });
}

async function getDataByCategory(req, res) {
  const categoryID = req.params.id;

  if (categoryID === "All") {
    res.redirect("/");
    return;
  }

  const allData = await db.getProductsByCategory(categoryID);

  res.render("index", { contentType: "productsList", allData });
}

async function getProductPageData(req, res) {
  const prodcutID = req.params.id;

  const productData = await db.getProductByID(prodcutID);

  res.render("index", { contentType: "productPage", productData });
}

async function renderNewProductForm(req, res) {
  const allData = await db.getAllData();

  res.render("index", {
    contentType: "newProduct",
    errors: [],
    body: {},
    allData,
  });
}

async function addNewProduct(req, res) {
  const allData = await db.getAllData();

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("index", {
      contentType: "newProduct",
      errors: errors.array(),
      body: req.body,
      allData,
    });
  } else {
    await db.insertNewProduct(req.body);

    res.redirect("/");
  }
}

async function renderEditProductForm(req, res) {
  const allData = await db.getAllDataWithProduct(req.params.id);

  console.log(allData);

  res.render("index", {
    contentType: "editProduct",
    errors: [],
    allData,
  });
}

async function submitEditProduct(req, res) {
  const productID = req.params.id;
  const allData = await db.getAllDataWithProduct(req.params.id);

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("index", {
      contentType: "editProduct",
      errors: errors.array(),
      allData,
    });
  } else {
    await db.updateProduct(productID, req.body);

    res.redirect("/");
  }
}

async function deleteProduct(req, res) {
  const productID = req.params.id;

  await db.deleteProductByID(productID);

  res.redirect("/");
}

module.exports = {
  renderAllProducts,
  getDataByCategory,
  getProductPageData,
  renderNewProductForm,
  addNewProduct,
  renderEditProductForm,
  submitEditProduct,
  deleteProduct,
};
