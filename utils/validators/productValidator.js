const { check } = require("express-validator");
const validatorMiddleware = require("../../middlewares/validatorMiddleware");
const Category = require("../../models/categoryModel");
const SubCategory = require("../../models/subCategoryModel");

exports.getProductValidator = [
  check("id").isMongoId().withMessage("Invalid Product Id format"),
  validatorMiddleware,
];

exports.createProductValidator = [
  check("title")
    .notEmpty()
    .withMessage("Category required")
    .isLength({ min: 3 })
    .withMessage("Minimum length is 3 characters")
    .isLength({ max: 100 })
    .withMessage("Maximum length is 100 characters"),
  check("description")
    .notEmpty()
    .withMessage("Description required")
    .isLength({ max: 2000 })
    .withMessage("Description length should not exceed 2000 characters"),
  check("quantity")
    .notEmpty()
    .withMessage("Quantity required")
    .isNumeric()
    .withMessage("Quantity must be a number"),
  check("sold").optional().isNumeric().withMessage("Sold must be a number"),
  check("price")
    .notEmpty()
    .withMessage("Price required")
    .isNumeric()
    .withMessage("Price must be a number")
    .isLength({ max: 32 })
    .withMessage("Price length should not exceed 32 characters"),
  check("priceAfterDiscount")
    .optional()
    .isNumeric()
    .toFloat()
    .withMessage("Price after discount must be a number")
    .custom((value, { req }) => {
      if (req.body.price <= value) {
        throw new Error(
          "Price after discount should be less than or equal to price"
        );
      }
      return true;
    }),
  check("colors")
    .optional()
    .isArray()
    .withMessage("Available color must be an array"),
  check("imageCover").notEmpty().withMessage("Product image cover is required"),
  check("images").optional().isArray().withMessage("Images must be an array"),
  check("category")
    .notEmpty()
    .withMessage("Category required")
    .isMongoId()
    .withMessage("Invalid category id")
    .custom((categoryid) =>
      Category.findById(categoryid).then((category) => {
        if (!category) {
          return Promise.reject(
            new Error(`No category found by this id:${categoryid} `) //+
          );
        }
      })
    ),
  check("brand").optional().isMongoId().withMessage("Invalid brand id"),
  //0 db return if match the ip
  check("subCategories")
    .optional()
    .isMongoId()
    .withMessage("Invalid sub category id")
    .custom((subcategoriesIds) =>
      SubCategory.find({ _id: { $exists: true, $in: subcategoriesIds } })
        .then((result) => {
          console.log(result.length);
        })
        .custom((val, { req }) =>
          SubCategory.find({ category: req.body.category }).then(
            (subcategories) => {
              //console.log(subcategories);
              const subCategoriesIdInDB = [];
              subcategories.forEach((subCategory) => {
                //get list of ids of sub categoris match the category id
                subCategoriesIdInDB.push(subCategory._id.toString());
              });
              //check if subcategories ids in db include subcategories in req.body
              const checker = (target, arr) =>
                val.every((v) => subCategoriesIdInDB.includes(v));
              //console.log(subCategoriesIdInDB);
              if (checker(val, subCategoriesIdInDB)) {
                return Promise.reject(
                  new Error(`subcategories not belong to category`)
                );
              }
            }
          )
        )
    ),
  check("ratingAverage")
    .optional()
    .isNumeric()
    .withMessage("Rating average must be a number")
    .isLength({ min: 1 })
    .withMessage("Rating average should be at least 1.0")
    .isLength({ max: 5 })
    .withMessage("Rating average should be at most 5.0"),
  check("ratingQuantity")
    .optional()
    .isNumeric()
    .withMessage("Rating quantity must be a number"),
  validatorMiddleware,
];

exports.updateProductValidator = [
  check("id").isMongoId().withMessage("Invalid Product Id format"),
  validatorMiddleware,
];

exports.deleteProductValidator = [
  check("id").isMongoId().withMessage("Invalid Product Id format"),
  validatorMiddleware,
];
