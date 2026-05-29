const pool = require("./pool");

async function getProductByID(product_id) {
  const { rows } = await pool.query(
    `SELECT * FROM products JOIN categories USING (category_id) JOIN suppliers USING (supplier_id) WHERE product_id = ($1)`,
    [product_id],
  );

  return rows[0];
}

async function getSupplierByID(supplier_id) {
  const { rows } = await pool.query(
    `SELECT * FROM suppliers WHERE supplier_id = ($1)`,
    [supplier_id],
  );

  return { rows };
}

async function getProductsByCategory(categoryID) {
  const { rows } = await pool.query(
    "SELECT * FROM products JOIN categories USING (category_id) WHERE category_id = ($1)",
    [categoryID],
  );

  const categoryData = await allCategoryData();
  const supplierData = await allSupplierData();

  return { productsData: rows, categoryData, supplierData };
}

async function searchProduct(product_info) {
  const { rows } = await pool.query(
    `SELECT * FROM products JOIN categories USING (category_id) JOIN suppliers USING (supplier_id) WHERE product_name ILIKE ($1) OR category_name ILIKE ($1) OR supplier_name ILIKE ($1)`,
    [`%${product_info}%`],
  );

  return { productsData: rows };
}

async function allProductData() {
  const { rows } = await pool.query(
    "SELECT * FROM products JOIN categories USING (category_id) ORDER BY product_name ASC",
  );

  return rows;
}

async function allCategoryData() {
  const { rows } = await pool.query(
    "SELECT category_id, category_name, COUNT(product_id) FROM categories LEFT JOIN products USING (category_id) GROUP BY category_id, category_name ORDER BY (category_id = 1), category_name ASC",
  );

  return rows;
}

async function allSupplierData(orderBy) {
  const { rows } = await pool.query(
    "SELECT * FROM suppliers WHERE supplier_id != 1 ORDER BY supplier_name ASC",
  );

  return rows;
}

async function getAllData() {
  const productsData = await allProductData();
  const categoryData = await allCategoryData();
  const supplierData = await allSupplierData();

  return { productsData, categoryData, supplierData };
}

async function getAllDataWithProduct(product_id) {
  const categoryData = await allCategoryData();
  const supplierData = await allSupplierData();
  const productData = await getProductByID(product_id);

  return { productData, categoryData, supplierData };
}

async function updateProduct(
  productID,
  {
    product_name,
    product_description,
    price,
    quantity,
    category_id,
    supplier_id,
    sku,
    image_Link,
  },
) {
  await pool.query(
    "UPDATE products SET product_name = ($1), product_description = ($2), price = ($3), quantity = ($4), category_id = ($5), supplier_id = ($6), sku = ($7), image_Link = ($8) WHERE product_id = ($9)",
    [
      product_name,
      product_description,
      price,
      quantity,
      category_id,
      supplier_id,
      sku,
      image_Link,
      productID,
    ],
  );
  return;
}

async function deleteProductByID(productID) {
  await pool.query("DELETE FROM products WHERE product_id = $1", [productID]);

  return;
}

async function insertNewSupplier({
  supplier_name,
  phone_number,
  email,
  address,
}) {
  await pool.query(
    "INSERT INTO suppliers (supplier_name, phone_number, email, address) VALUES (($1), ($2), ($3), ($4))",
    [supplier_name, phone_number, email, address],
  );
  return;
}

async function updateSupplier(supplierID, data) {
  await pool.query(
    "UPDATE suppliers SET supplier_name = $1, phone_number = $2, email = $3, address = $4 WHERE supplier_id = $5",
    [
      data.supplier_name,
      data.phone_number,
      data.email,
      data.address,
      supplierID,
    ],
  );
}

async function deleteSupplierByID(supplierID) {
  await pool.query("DELETE FROM suppliers WHERE supplier_id = $1", [
    supplierID,
  ]);

  return;
}

async function getCategoryByID(categoryID) {
  const { rows } = await pool.query(
    "SELECT * FROM categories WHERE category_id = $1",
    [categoryID],
  );

  return rows;
}

// update and delete, need to add items that doesnt have category to be in uncategorised, they are being filtered out by join left query.
// delete works weirdly for socks

// check for update categories results too.
async function updateCategory(categoryID, categoryName) {
  await pool.query(
    "UPDATE categories SET category_name = $2 WHERE category_id = $1",
    [categoryID, categoryName],
  );

  return;
}

async function deleteCategory(categoryID) {
  await pool.query("DELETE FROM categories WHERE category_id = $1", [
    categoryID,
  ]);

  await pool.query(
    "UPDATE products SET category_id = 1 WHERE category_id = $1",
    [categoryID],
  );

  return;
}

async function insertNewProduct({
  product_name,
  product_description,
  price,
  quantity,
  category_id,
  supplier_id,
  sku,
  image_link,
}) {
  await pool.query(
    "INSERT INTO products (product_name, product_description, price, quantity, category_id, supplier_id, sku, image_link) VALUES (($1), ($2), ($3), ($4), ($5), ($6), ($7), ($8))",
    [
      product_name,
      product_description,
      price,
      quantity,
      category_id,
      supplier_id,
      sku,
      image_link,
    ],
  );
  return;
}

async function insertNewCategory({ category_name }) {
  await pool.query(
    "INSERT INTO categories (category_name) VALUES (($1), ($2))",
    [category_name],
  );
  return;
}

module.exports = {
  getAllData,
  allProductData,
  allCategoryData,
  allSupplierData,
  getProductByID,
  getSupplierByID,
  getProductsByCategory,
  searchProduct,
  insertNewSupplier,
  updateSupplier,
  deleteSupplierByID,
  insertNewProduct,
  insertNewCategory,
  getCategoryByID,
  updateCategory,
  deleteCategory,
  getAllDataWithProduct,
  updateProduct,
  deleteProductByID,
};
