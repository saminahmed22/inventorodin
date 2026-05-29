const { body } = require("express-validator");

const validate = [
  body("category_name")
    .notEmpty()
    .withMessage("A category name is required")
    .trim()
    .escape(),
];

module.exports = { validate };
