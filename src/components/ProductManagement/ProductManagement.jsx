import React, { useState } from "react";
import ProductForm from "./ProductForm";
import { ToastContainer } from "react-toastify";
import ProductTable from "./ProductTable";
import { Outlet } from "react-router";

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const handleAddProduct = (newProduct) => {
    const newProducts = [...products, newProduct];
    setProducts(newProducts);
  };
  return (
    <div>
      <ProductForm handleAddProduct={handleAddProduct}></ProductForm>
      <ProductTable products={products}></ProductTable>
      <ToastContainer />
    </div>
  );
};

export default ProductManagement;
