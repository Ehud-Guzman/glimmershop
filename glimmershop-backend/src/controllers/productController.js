import Product from "../models/Product.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { ErrorResponse } from "../utils/ErrorResponse.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../utils/cloudinary.js";
import fs from "fs";

// @desc    Get all products (search, filter, sort, pagination)
// @route   GET /api/products
// @access  Public
export const getProducts = asyncHandler(async (req, res) => {
  const { q, category, minPrice, maxPrice, sortBy, limit, page } = req.query;

  const query = {};
  if (q) query.name = { $regex: q, $options: "i" };
  if (category) query.category = category;
  if (minPrice || maxPrice)
    query.price = {
      ...(minPrice && { $gte: Number(minPrice) }),
      ...(maxPrice && { $lte: Number(maxPrice) }),
    };

  const sortOptions = {};
  if (sortBy) {
    const [field, order] = sortBy.split(":");
    sortOptions[field] = order === "desc" ? -1 : 1;
  } else {
    sortOptions.createdAt = -1;
  }

  const perPage = Number(limit) || 20;
  const currentPage = Number(page) || 1;
  const skip = (currentPage - 1) * perPage;

  const total = await Product.countDocuments(query);
  const products = await Product.find(query)
    .sort(sortOptions)
    .skip(skip)
    .limit(perPage);

  res.status(200).json({
    success: true,
    count: products.length,
    total,
    page: currentPage,
    pages: Math.ceil(total / perPage),
    products,
  });
});

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
export const getProductById = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) return next(new ErrorResponse("Product not found", 404));

  res.status(200).json({ success: true, product });
});

// @desc    Create new product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = asyncHandler(async (req, res, next) => {
  req.body.createdBy = req.user._id;

  // Handle image upload (if provided)
  let uploadedImage = null;
  if (req.file) {
    const cloud = await uploadToCloudinary(req.file.path);
    uploadedImage = {
      url: cloud.secure_url,
      public_id: cloud.public_id,
    };
    fs.unlinkSync(req.file.path); // clean local temp
  }

  const product = await Product.create({
    ...req.body,
    images: uploadedImage ? [uploadedImage] : [],
  });

  res.status(201).json({ success: true, product });
});

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = asyncHandler(async (req, res, next) => {
  let product = await Product.findById(req.params.id);
  if (!product) return next(new ErrorResponse("Product not found", 404));

  // Handle image replacement
  if (req.file) {
    // delete old image from Cloudinary
    if (product.images && product.images.length > 0) {
      for (const img of product.images) {
        await deleteFromCloudinary(img.public_id);
      }
    }
    const cloud = await uploadToCloudinary(req.file.path);
    req.body.images = [{ url: cloud.secure_url, public_id: cloud.public_id }];
    fs.unlinkSync(req.file.path);
  }

  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({ success: true, product });
});

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) return next(new ErrorResponse("Product not found", 404));

  // Delete Cloudinary images
  if (product.images && product.images.length > 0) {
    for (const img of product.images) {
      await deleteFromCloudinary(img.public_id);
    }
  }

  await product.deleteOne();
  res.status(200).json({ success: true, message: "Product removed" });
});

// @desc    Restore product
// @route   PUT /api/products/:id/restore
// @access  Private/Admin
export const restoreProduct = asyncHandler(async (req, res, next) => {
  const product = await Product.findById(req.params.id);

  if (!product) return next(new ErrorResponse("Product not found", 404));
  if (!product.isDeleted)
    return next(new ErrorResponse("Product is already active", 400));

  product.isDeleted = false;
  await product.save();

  res.status(200).json({
    success: true,
    message: "Product restored successfully",
    product,
  });
});
