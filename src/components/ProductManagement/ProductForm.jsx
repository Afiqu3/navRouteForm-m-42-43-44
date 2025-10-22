import React, { useState } from "react";
import { toast } from "react-toastify";

const ProductForm = ({ handleAddProduct }) => {
  const [error, setError] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const price = e.target.price.value;
    const quantity = e.target.quantity.value;
    if (name.length === 0) {
      toast("Name is Required");
      setError("Name is Required");
      return;
    } else if (price.length === 0) {
      toast("Price is Required");
      setError("Price is Required");
      return;
    } else if (quantity.length === 0) {
      toast("Quantity is Required");
      setError("Quantity is Required");
      return;
    } else if (price < 0) {
      toast("Price can't be negative");
      setError("Price can't be negative");
      return;
    } else if (quantity < 0) {
      toast("Quantity can't be negative");
      setError("Quantity can't be negative");
      return;
    } else {
      setError("");
    }
    // console.log(name, price, quantity);
    const newProduct = { name, price, quantity };
    // console.log(newProduct);
    handleAddProduct(newProduct);
  };
  return (
    <div className="text-center">
      <h1 className="text-3xl font-black py-7">Add a Product</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          className="input"
        />
        <br />
        <br />
        <input
          type="text"
          name="price"
          placeholder="Product Price"
          className="input"
        />
        <br />
        <br />
        <input
          type="text"
          name="quantity"
          placeholder="Product Quantity"
          className="input"
        />
        <br />
        <br />
        <input type="submit" value="Submit" className="btn btn-neutral" />
      </form>
    </div>
  );
};

export default ProductForm;
