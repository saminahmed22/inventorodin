const pool = require("./pool");

async function getAllData() {
  const { rows } = await pool.query(
    "SELECT * FROM products JOIN categories USING (category_id) JOIN suppliers USING (supplier_id)",
  );

  return rows;
}

async function getProductByID(product_id) {
  const { rows } = await pool.query(
    `SELECT * FROM products JOIN categories USING (category_id) JOIN suppliers USING (supplier_id) WHERE product_id = ($1)`,
    [product_id],
  );

  return rows;
}

async function getProductsByCategory(categoryID) {
  const { rows } = await pool.query(
    "SELECT * FROM products WHERE category_id = ($1)",
    [categoryID],
  );

  return rows;
}

async function searchProduct(product_info) {
  const { rows } = await pool.query(
    `SELECT * FROM products JOIN categories USING (category_id) JOIN suppliers USING (supplier_id) WHERE product_name ILIKE ($1) OR category_name ILIKE ($1) OR supplier_name ILIKE ($1)`,
    [`%${product_info}%`],
  );

  return { productsData: rows };
}

async function getSuppliersList() {
  const { rows } = await pool.query(
    "SELECT * FROM suppliers WHERE supplier_id != 1",
  );

  return rows;
}

async function fetchEverythingCategory() {
  const { rows } = await pool.query(
    "SELECT category_id, category_name, category_image_link, COUNT(product_id) AS count FROM products JOIN categories USING (category_id) GROUP BY category_id, category_name, category_image_link",
  );

  return rows;
}

async function homePageProductQuery() {
  const { rows } = await pool.query(
    "SELECT product_name, price, quantity, image_link, category_name, category_id FROM products JOIN categories USING (category_id)",
  );

  return rows;
}

async function homePageQuery() {
  const categoryData = await fetchEverythingCategory();
  const productsData = await homePageProductQuery();

  return { categoryData, productsData };
}

module.exports = {
  getAllData,
  getProductByID,
  getProductsByCategory,
  searchProduct,
  getSuppliersList,
  fetchEverythingCategory,
  homePageQuery,
};
