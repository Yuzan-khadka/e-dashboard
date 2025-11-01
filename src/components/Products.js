import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SearchProduct from "./SearchProduct";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [searchKey, setSearchKey] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/products");

      if (!response.ok) {
        setError(true);
        throw new Error(`Response status: ${response.status}`);
      }

      const data = await response.json();
      setProducts(data);
      setAllProducts(data);
      setError(false);
    } catch (err) {
      setError(true);
      setErrorMsg(` ${err.message}`);
    }
  };

  const handleDelete = async (prod) => {
    const id = prod._id;

    try {
      const response = await fetch(`http://localhost:3000/api/product/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        setError(true);
        throw new Error(`Response status: ${response.status}`);
      }

      await response.json();

      setError(false);
      await fetchProducts();
    } catch (err) {
      setError(true);
      setErrorMsg(`Error has occured: ${err.message}`);
    }
  };

  const handleUpdate = (prod) => {
    const id = prod._id;

    navigate(`/update/${id}`);
  };

//   const handleSearch = async (e) => {


//     //   if (value.trim() === "") {
//     //     setProducts(allProducts);
//     //   } else {
//     //     const filtered = allProducts.filter(prod =>
//     //       prod.name.toLowerCase().includes(value.toLowerCase())
//     //     );
//     //     setProducts(filtered);
//     //     console.log(filtered);
//     //   }

//     const key = e.target.value;
//     setSearchKey(key);

//     if(key){
//          try {
//       const response = await fetch(`http://localhost:3000/api/search/${key}`);

//       if (response.status !== 200) {
//         setError(true);
//         setProducts([]);
//         setErrorMsg(`No match found!!`);
//       }else{
//           const data = await response.json();
//           if(data){
//              setProducts(data);
//              setError(false);
//       }
//       }
     
//     } catch (err) {
//       setError(true);
//       setErrorMsg(`Error has occured: ${err.message}`);
//     }
        
//     }else{
//         fetchProducts();
//     }
   
//   };

useEffect(() => {
  const delayDebounce = setTimeout(() => {
    if (searchKey) handleSearch({ target: { value: searchKey } });
  }, 400); // 400ms delay

  return () => clearTimeout(delayDebounce);
}, [searchKey]);

  const handleSearch = async (e) => {
  const key = e.target.value.trim();
  setSearchKey(key);

  if (key) {
    try {
      const response = await fetch(`http://localhost:3000/api/search/${key}`);

      if (!response.ok) {
        setError(true);
        setProducts([]);
        setErrorMsg(`No match found!!`);
        return;
      }

      const data = await response.json();

      // Handle empty or string responses
      if (!data || data.length === 0 || typeof data === "string") {
        setError(true);
        setProducts([]);
        setErrorMsg(`No match found!!`);
        return;
      }

      // ✅ If we got valid data
      setProducts(data);
      setError(false);
      setErrorMsg("");
    } catch (err) {
      setError(true);
      setProducts([]);
      setErrorMsg(`Error has occurred: ${err.message}`);
    }
  } else {
    // If the input is cleared, show all products again
    fetchProducts();
    setError(false);
    setErrorMsg("");
  }
};


  return (
    <div className="main-section">
      <div className="search-section">
        <h1>Products</h1>

        <SearchProduct handleSearch={handleSearch} searchKey={searchKey} />
      </div>

      <div className="product-table">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Company</th>
              <th>Created Date</th>
              <th>Username</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {!products && (
              <tr style={{ textAlign: "center" }}>
                <td colSpan={8}>.....Loading......</td>
              </tr>
            )}
            {products &&
              products.length > 0 &&
              products.map((prod, index) => {
                const formattedDate = new Date(
                  prod.createdDate
                ).toLocaleDateString();
                return (
                  <tr key={prod._id}>
                    <td>{prod.name}</td>
                    <td>{prod.price}</td>
                    <td>{prod.category}</td>
                    <td>{prod.quantity}</td>
                    <td>{prod.company}</td>
                    <td>{formattedDate}</td>
                    <td>{prod.name}</td>
                    <td>
                      <button
                        className="updt-btn"
                        onClick={() => handleUpdate(prod)}
                      >
                        Update
                      </button>
                      <button
                        className="del-btn"
                        onClick={() => handleDelete(prod)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            {/* {products <=0 && <tr style={{textAlign:"center"}}><td colSpan = {8}>No products found!!!</td></tr>} */}
            {error && (
              <tr style={{ textAlign: "center" }}>
                <td colSpan={8}>{errorMsg}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Products;
