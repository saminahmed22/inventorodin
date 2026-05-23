const db = require("../db/queires");

async function getSearchResult(req, res) {
  const searchInput = req.query.searchInput;

  const allData = await db.searchProduct(searchInput);

  res.render("index", { contentType: "search", allData });
}

module.exports = { getSearchResult };
