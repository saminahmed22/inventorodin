const db = require("../db/queires");

async function fetchHomePageData(req, res) {
  const allData = await db.homePageQuery();

  res.render("index", { contentType: "productsList", allData });
}

module.exports = { fetchHomePageData };
