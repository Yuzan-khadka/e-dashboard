import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const Products = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");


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
      setError(false);

    } catch (err) {
        setError(true);
      setErrorMsg(`Error has occured: ${err.message}`);
    }
  };

  const handleDelete = async (prod) => {

    const id = prod._id;

    try{
        const response = await fetch(`http://localhost:3000/api/product/${id}`,{
            method: "DELETE",
            headers: { "Content-Type": "application/json",
          }
        })
       
        if(!response.ok){
            setError(true);
            throw new Error(`Response status: ${response.status}`);
        }

        await response.json();

        setError(false);
        await fetchProducts();

    }catch(err){
         setError(true);
      setErrorMsg(`Error has occured: ${err.message}`);
    }
  }

  const handleUpdate = (prod) => {
    const id = prod._id; 

   navigate(`/update/${id}`);

  }

  return (
    <div className="main-section">
      <h1>Products</h1>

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
            {!products && <tr style={{textAlign:"center"}}><td colSpan = {8}>.....Loading......</td></tr>}
            {products && products.length > 0 &&
              products.map((prod,index) => {
                const formattedDate = new Date(prod.createdDate).toLocaleDateString();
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
                      <button className="updt-btn" onClick={() => handleUpdate(prod)}>Update</button>
                      <button className="del-btn" onClick={() => handleDelete(prod)}>Delete</button>
                    </td>
                  </tr>
                );
              })
            }
            {products <=0 && <tr style={{textAlign:"center"}}><td colSpan = {8}>No products found!!!</td></tr>}
            {error && <tr style={{textAlign:"center"}}><td colSpan = {8}>{errorMsg}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Products;
