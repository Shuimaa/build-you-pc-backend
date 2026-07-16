const { ProductModel } = require("../models/productModel");

function getProducts(req, res) {
    ProductModel.find()
        .then((data) => {
            res.status(200).json({
                msg: "Products fetched successfully",
                data: data
            });
        })
        .catch((err) => {
            res.status(500).json({
                msg: "Error fetching products",
                error: err
            });
        });
}

function addProduct(req, res) {
    let newProduct = req.body;

    ProductModel.create(newProduct)
        .then((data) => {
            res.status(201).json({
                msg: "Product added successfully",
                data: newProduct
            });
        })
        .catch((err) => {
            res.status(500).json({
                msg: "Error adding product",
                error: err
            });
        });
}

function updateProduct(req, res) {
  const id = req.params.id;
  const updatedProduct = req.body;

  ProductModel.findByIdAndUpdate(id, updatedProduct, { new: true })
    .then((data) => {
      res.status(200).json({
        msg: "Product updated successfully",
        data: data,
      });
    })
    .catch((err) => {
      res.status(500).json({
        msg: "Error updating product",
        error: err,
      });
    });
}
function deleteProduct(req, res) {
  const id = req.params.id;

  ProductModel.findByIdAndDelete(id)
    .then((data) => {
      res.status(200).json({
        msg: "Product deleted successfully",
        data: data,
      });
    })
    .catch((err) => {
      res.status(500).json({
        msg: "Error deleting product",
        error: err,
      });
    });
}
module.exports = {
  getProducts,
  addProduct,
  updateProduct,
 deleteProduct,
};