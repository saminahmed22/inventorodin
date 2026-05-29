const { body } = require("express-validator");

const validate = [
  body("supplier_name")
    .notEmpty()
    .withMessage("A supplier name is required")
    .trim()
    .escape(),

  body("phone_number")
    .isMobilePhone("any")
    .withMessage("Must be a valid phone number")
    .trim()
    .escape()
    .optional({ checkFalsy: true }),

  body("email")
    .isEmail()
    .withMessage("Must be a valid Email")
    .trim()
    .escape()
    .optional({ checkFalsy: true }),

  body("address")
    .notEmpty()
    .withMessage("A category name is required")
    .trim()
    .escape()
    .optional({ checkFalsy: true }),
];

module.exports = { validate };
