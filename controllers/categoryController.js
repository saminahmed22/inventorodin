const db = require("../db/queires");

const { body, validationResult, matchedData } = require("express-validator");

async function getEverythingCategory(req, res) {
  render("/partials/category/addCategoryForm");

  const allCategories = await db.allCategoryData();

  res.render("index", { contentType: "categoryList", allCategories });
}

async function renderNewCategoryForm(req, res) {
  return res.render("index", {
    contentType: "newCategory",
    errors: [],
    body: {},
  });
}

async function addNewCategory(req, res) {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).render("index", {
      contentType: "newCategory",
      errors: errors.array(),
      body: req.body,
    });
  } else {
    await db.insertNewCategory(req.body);

    res.redirect("/");
  }
}

async function renderEditCategoryForm(req, res) {
  const categoryID = req.params.id;

  const categoryData = await db.getCategoryByID(categoryID);

  res.render("index", {
    contentType: "editCategory",
    categoryData,
    errors: [],
  });
}

async function submitEditCategory(req, res) {
  const categoryID = req.params.id;

  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res
      .status(400)
      .render("index", { contentType: "editCategory", errors: errors.array() });
  } else {
    await db.updateCategory(categoryID, req.body.category_name);

    res.redirect("/");
  }
}

async function deleteCategory(req, res) {
  const categoryID = req.params.id;

  await db.deleteCategory(categoryID);

  res.redirect("/");
}

module.exports = {
  getEverythingCategory,
  renderNewCategoryForm,
  addNewCategory,
  renderEditCategoryForm,
  submitEditCategory,
  deleteCategory,
};
