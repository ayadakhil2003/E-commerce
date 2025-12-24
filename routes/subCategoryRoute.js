const express = require("express");
const {
  createSubCategoryValidator,
  getSubCategoryValidator,
  deleteSubCategoryValidator,
  updateSubCategoryValidator,
} = require("../utils/validators/subCategoryValidator");
const {
  createSubCategories,
  getSubCategories,
  getSubCategory,
  deleteSubCategory,
  updateSubCategory,
  setCategoryIdToBody,
  createFolterObj,
} = require("../services/subCategoryServices");
// mergeParams :allow us to access parameters on other routers
//ex: we need to access categoryId from category router
const router = express.Router({ mergeParams: true });
router
  .route("/")
  .post(setCategoryIdToBody, createSubCategoryValidator, createSubCategories)
  .get(createFolterObj, getSubCategories);
router
  .route("/:id")
  .get(getSubCategoryValidator, getSubCategory)
  .put(updateSubCategoryValidator, updateSubCategory)
  .delete(deleteSubCategoryValidator, deleteSubCategory);
module.exports = router;
