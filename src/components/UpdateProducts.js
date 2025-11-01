import { useParams } from "react-router-dom";
import { useApi } from "../custom_hooks/useApi";
import { useEffect, useState } from "react";

const UpdateProducts = () => {
  const [item, setItem] = useState({
    name: "",
    price: "",
    category: "",
    company: "",
    quantity: "",
    createdDate: "",
  });

  const auth = localStorage.getItem("user");
  const userId = auth ? JSON.parse(auth)._id : null;

  const { id } = useParams();

  const { formData, isError, message, handleOnChange, handleSubmit } = useApi({
    initialValues: item,
    url: `http://localhost:3000/api/update/${id}`,
    successMsg: "Product updated successfully",
    errorMsg: "Update products Failed",
    saveUser: false,
    method: "PATCH",
  });

  useEffect(() => {
    fetchSingleProduct();
  }, [id]);

  const fetchSingleProduct = async () => {
    if (id) {
      try {
        const response = await fetch(`http://localhost:3000/api/product/${id}`);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const data = await response.json();

        let formattedDate = "";
        if (data.createdDate) {
          const dateObj = new Date(data.createdDate);
          if (!isNaN(dateObj)) {
            formattedDate = dateObj.toISOString().slice(0, 10);
          }
        }

        // set the formatted date into the product object
        setItem({ ...data, createdDate: formattedDate });
      } catch (err) {
        console.log(`Error has occured: ${err.message}`);
      }
    }
  };

  const handleUpdateProduct = () => {
    // console.log(userId);
    if (userId) {
      handleSubmit({ userId: userId });
    }
  };

  return (
    <div className="product">
      <h1>Update Products</h1>
      <input
        className="inputBox"
        type="text"
        placeholder="Enter product name"
        name="name"
        value={formData?.name || ""}
        onChange={handleOnChange}
      />
      {isError && !formData.name && (
        <span className="invalid-input">Enter valid product name</span>
      )}
      <input
        className="inputBox"
        type="number"
        placeholder="Enter product price"
        name="price"
        value={formData?.price}
        onChange={handleOnChange}
      />
      {isError && !formData.price && (
        <span className="invalid-input">Enter valid product price</span>
      )}

      <input
        className="inputBox"
        type="text"
        placeholder="Enter product category"
        name="category"
        value={formData?.category}
        onChange={handleOnChange}
      />
      {isError && !formData.category && (
        <span className="invalid-input">Enter valid product category</span>
      )}

      <input
        className="inputBox"
        type="text"
        placeholder="Enter product company"
        name="company"
        value={formData?.company}
        onChange={handleOnChange}
      />
      {isError && !formData.company && (
        <span className="invalid-input">Enter valid product company</span>
      )}

      <input
        className="inputBox"
        type="number"
        placeholder="Enter product quantity"
        name="quantity"
        value={formData?.quantity}
        onChange={handleOnChange}
      />
      {isError && !formData.quantity && (
        <span className="invalid-input">Enter valid product quantity</span>
      )}

      <input
        className="inputBox"
        type="date"
        placeholder="Enter product added date"
        name="createdDate"
        value={formData?.createdDate}
        onChange={handleOnChange}
      />
      {isError && !formData.createdDate && (
        <span className="invalid-input">Enter valid product date</span>
      )}

      <button type="button" className="appBtn" onClick={handleUpdateProduct}>
        Update Product
      </button>

      {message && <p>{message}</p>}
    </div>
  );
};

export default UpdateProducts;
