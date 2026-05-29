const { body } = require("express-validator");

const validate = [
  body("product_name")
    .notEmpty()
    .withMessage("A product name is required")
    .trim()
    .escape(),

  body("product_description").trim().escape().optional({ checkFalsy: true }),

  body("price")
    .notEmpty()
    .bail()
    .withMessage("A product price is required")
    .matches(/^\d+(\.\d{1,2})?$/)
    .withMessage("Price must be a valid number with up to 2 decimal places")
    .trim()
    .escape()
    .toFloat(),

  body("quantity")
    .notEmpty()
    .bail()
    .withMessage("A product quantity is required")
    .isInt()
    .withMessage("Only whole numbers are allowed for quantity count")
    .trim()
    .escape()
    .toInt(),

  body("image_link")
    .isURL()
    .withMessage("Enter a valid url")
    .trim()
    .optional({ checkFalsy: true }),
];

module.exports = { validate };
