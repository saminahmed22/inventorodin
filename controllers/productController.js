const db = require("../db/queires");

async function renderAllProducts(req, res) {
  const allProducts = await db.getAllProducts();

  res.render("index", { contentType: "productsList", allProducts });
}

async function getDataByCategory(req, res) {
  const categoryID = req.params.id;

  const productsData = await db.getProductsByCategory(categoryID);
  const categoryData = await db.fetchEverythingCategory();

  const allData = { productsData, categoryData };

  res.render("index", { contentType: "productsList", allData });
}

module.exports = { renderAllProducts, getDataByCategory };
