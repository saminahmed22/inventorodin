const db = require("../db/queires");

async function getAllSuppliers(req, res) {
  const allSuppliers = await db.getSuppliersList();

  res.render("index", { contentType: "suppliersList", allSuppliers });
}

module.exports = { getAllSuppliers };
