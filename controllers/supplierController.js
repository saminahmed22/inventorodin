const db = require("../db/queires");
const { body, validationResult, matchedData } = require("express-validator");

async function getAllSuppliers(req, res) {
  const allSuppliers = await db.allSupplierData();

  res.render("index", { contentType: "suppliersList", allSuppliers });
}

async function renderNewSupplierForm(req, res) {
  res.render("index", { contentType: "newSupplier", errors: [], body: {} });
}

async function addNewSupplier(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("index", {
      contentType: "newSupplier",
      errors: errors.array(),
      body: req.body,
    });
  } else {
    await db.insertNewSupplier(req.body);

    res.redirect("/suppliers");
  }
}

async function renderEditSupplierForm(req, res) {
  const supplierData = await db.getSupplierByID(req.params.id);
  res.render("index", {
    contentType: "editSupplier",
    supplierData: supplierData.rows,
    errors: [],
  });
}

async function submitEditSupplier(req, res) {
  const supplierID = req.params.id;
  const supplierData = await db.getSupplierByID(supplierID);
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("index", {
      contentType: "editSupplier",
      supplierData: supplierData.rows,
      errors: errors.array(),
    });
  } else {
    await db.updateSupplier(supplierID, req.body);

    res.redirect("/suppliers");
  }
}

async function deleteSupplier(req, res) {
  const supplierID = req.params.id;

  await db.deleteSupplierByID(supplierID);

  res.redirect("/suppliers");
}

module.exports = {
  getAllSuppliers,
  renderNewSupplierForm,
  addNewSupplier,
  renderEditSupplierForm,
  submitEditSupplier,
  deleteSupplier,
};
