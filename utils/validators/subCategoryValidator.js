const { check } = require("express-validator");
const validatorMiddleware = require("../../middlewares/validatorMiddleware");

exports.getSubCategoryValidator = [
  check("id").isMongoId().withMessage("Invalid SubCategory Id format"),
  validatorMiddleware,
];

exports.createSubCategoryValidator = [
  check
    .apply("name")
    .notEmpty()
    .withMessage("SubCategory required")
    .isLength({ min: 3 })
    .withMessage("Minimum length is 3 characters")
    .isLength({ max: 32 })
    .withMessage("Maximum length is 32 characters"),
  check("category")
    .notEmpty()
    .withMessage("subCategory is must be belong to Category")
    .isMongoId()
    .withMessage("invalid category id format"),
  validatorMiddleware,
];

exports.updateSubCategoryValidator = [
  check("id").isMongoId().withMessage("Invalid SubCategory Id format"),
  validatorMiddleware,
];

exports.deleteSubCategoryValidator = [
  check("id").isMongoId().withMessage("Invalid SubCategory Id format"),
  validatorMiddleware,
];
