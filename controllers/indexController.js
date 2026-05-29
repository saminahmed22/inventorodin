const db = require("../db/queires");

async function fetchHomePageData(req, res) {
  const allData = await db.getAllData();

  res.render("index", { contentType: "productsList", allData });
}

module.exports = { fetchHomePageData };
