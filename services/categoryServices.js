const slugify = require("slugify");
const mongoose = require("mongoose");
const asyncHandler = require("express-async-handler");
const ApiError = require("../utils/apiError");
const CategoryModel = require("../models/categoryModel");

// @desc Create category
// @route POST /api/v1/categories
//@access Private (admin)
exports.createCategories = asyncHandler(async (req, res) => {
  const name = req.body.name;
  const category = await CategoryModel.create({
    name,
    slug: slugify(name),
  });

  res.status(201).json({ data: category });
});

// @desc Get list of category
// @route GET /api/v1/categories
//@access Public

exports.getCategories = asyncHandler(async (req, res) => {
  const page = req.query.pages * 1 || 1;
  const limit = req.query.limit * 1 || 5;
  const skip = (page - 1) * limit;
  const categories = await CategoryModel.find().skip(skip).limit(limit);
  res.status(200).json({ results: categories.length, page, data: categories });
});

// @desc Get spacific category by id
// @route GET /api/v1/categories/:id
//@access Public
/// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!مشكله!!!!!!!!!!!!!!!!!!
exports.getCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const category = await CategoryModel.findById(id);
  if (!category) {
    //res.status(404).json({ mas: `No Category found by this id ${id}` });
    return next(new ApiError(`No Category found by this id ${id}`, 404));
  }
  res.status(200).json({ data: category });
});

// @desc Update spacific category by id
// @route PUT /api/v1/categories/:id
//@access Private
exports.updateCategory = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.body;
  const category = await CategoryModel.findByIdAndUpdate(
    id,
    { name, slug: slugify(name) },
    { new: true }
  );
  if (!category) {
    //res.status(404).json({ msg: `No Category found by this id ${id}` });
    return next(new ApiError(`No Category found by this id ${id}`, 404));
  }
  res.status(200).json({ data: category });
});

// @desc Delete spacific category by id
// @route DELETE /api/v1/categories/:id
//@access Private
exports.deleteCategory = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const category = await CategoryModel.findByIdAndDelete(id);
  if (!category) {
    //res.status(404).json({ msg: `No Category found by this id ${id}` });
    return next(new ApiError(`No Category found by this id ${id}`, 404));
  }
  res.status(204).send();
});

/* 
exports.createCategories = (req, res) => {
  //bdl lma astkhdm new estkhdemt create
  const name = req.body.name;
  CategoryModel.create(
    { name, slug: slugify(name) }
      .then((category) => res.statue(201).json({ data: category }))
      .catch((err) => res.statue(400).send(err))
  );

  //const newCategory = new CategoryModel({ name, slug: slugify(name) });
  //newCategory
  //.save()
  //.then((doc) => {
  //res.json(doc);
  //})
  //.catch((err) => {
  //res.json(err);
  //});
};

 */
