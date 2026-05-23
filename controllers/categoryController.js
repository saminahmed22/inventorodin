const db = require("../db/queires");

async function getEverythingCategory(req, res) {
  const allCategories = await db.fetchEverythingCategory();

  res.render("index", { contentType: "categoryList", allCategories });
}

module.exports = { getEverythingCategory };
