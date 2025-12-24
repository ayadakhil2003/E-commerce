const slugify = require("slugify");
const asyncHandler = require("express-async-handler");
const ApiError = require("../utils/apiError");
const Product = require("../models/productModel");
const ApiFeatures = require("../utils/apiFeatures");

// @desc Create product
// @route POST /api/v1/product
//@access Private (admin)
exports.createProduct = asyncHandler(async (req, res) => {
  req.body.slug = slugify(req.body.title);
  const product = await Product.create(req.body);
  res.status(201).json({ data: product });
});

// @desc Get list of product
// @route GET /api/v1/product
//@access Public

exports.getProducts = asyncHandler(async (req, res) => {
  const apiFeatures = new ApiFeatures(Product.find(), req.query)
    .filter()
    .search()
    .sort()
    .limitField()
    .paginate();

  const products = await apiFeatures.mongooseQuery();

  res.status(200).json({ results: products.length, data: products });
});

// @desc Get spacific product by id
// @route GET /api/v1/product/:id
//@access Public
exports.getProduct = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const product = await Product.findById(id);
  if (!product) {
    return next(new ApiError(`No Product found by this id ${id}`, 404));
  }
  res.status(200).json({ data: product });
});

// @desc Update spacific product by id
// @route PUT /api/v1/product/:id
//@access Private
exports.updateProduct = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  if (req.body.title) req.body.slug = slugify(req.body.title);

  const product = await Product.findByIdAndUpdate(id, req.body, { new: true });
  if (!product) {
    return next(new ApiError(`No Product found by this id ${id}`, 404));
  }
  res.status(200).json({ data: product });
});

// @desc Delete spacific product by id
// @route DELETE /api/v1/product/:id
//@access Private
exports.deleteProduct = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const product = await Product.findByIdAndDelete(id);
  if (!product) {
    return next(new ApiError(`No Product found by this id ${id}`, 404));
  }
  res.status(204).send();
});
