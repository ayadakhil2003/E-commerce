const slugify = require("slugify");
const mongoose = require("mongoose");
const asyncHandler = require("express-async-handler");
const ApiError = require("../utils/apiError");
const Brand = require("../models/brandModel");

// @desc Create Brand
// @route POST /api/v1/brands
//@access Private (admin)
exports.createBrand = asyncHandler(async (req, res) => {
  const name = req.body.name;
  const brand = await Brand.create({
    name,
    slug: slugify(name),
  });

  res.status(201).json({ data: brand });
});

// @desc Get list of brands
// @route GET /api/v1/brands
//@access Public

exports.getBrands = asyncHandler(async (req, res) => {
  const page = req.query.pages * 1 || 1;
  const limit = req.query.limit * 1 || 5;
  const skip = (page - 1) * limit;
  const brands = await Brand.find({}).skip(skip).limit(limit);
  res.status(200).json({ results: brands.length, page, data: brands });
});

// @desc Get spacific Brand by id
// @route GET /api/v1/brands/:id
//@access Public
/// !!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!مشكله!!!!!!!!!!!!!!!!!!
exports.getBrand = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const brand = await Brand.findById(id);
  if (!Brand) {
    return next(new ApiError(`No Brand found by this id ${id}`, 404));
  }
  res.status(200).json({ data: brand });
});

// @desc Update spacific Brand by id
// @route PUT /api/v1/brands/:id
//@access Private
exports.updateBrand = asyncHandler(async (req, res, next) => {
  const { id } = req.params;
  const { name } = req.body;
  const brand = await Brand.findOneAndUpdate(
    { _id: id },
    { name, slug: slugify(name) },
    { new: true }
  );
  if (!brand) {
    //res.status(404).json({ msg: `No Category found by this id ${id}` });
    return next(new ApiError(`No Brand found by this id ${id}`, 404));
  }
  res.status(200).json({ data: brand });
});

// @desc Delete spacific Brand by id
// @route DELETE /api/v1/brands/:id
//@access Private
exports.deleteBrand = asyncHandler(async (req, res, next) => {
  const id = req.params.id;
  const brand = await Brand.findByIdAndDelete(id);
  if (!brand) {
    //res.status(404).json({ msg: `No Category found by this id ${id}` });
    return next(new ApiError(`No Brand found by this id ${id}`, 404));
  }
  res.status(204).send();
});
