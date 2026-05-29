const db = require("../db/queires");

async function getSearchResult(req, res) {
  if (req.params.id === "all") {
    res.redirect("/");
    return;
  }

  const searchInput = req.query.searchInput;

  const allData = await db.searchProduct(searchInput);

  res.render("index", { contentType: "search", allData });
}

module.exports = { getSearchResult };
