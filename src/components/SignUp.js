import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApi } from "../custom_hooks/useApi";

const initialValues = {
  name: "",
  email: "", 
  password: "",
};

const SignUp = () => {

     const {formData, message, isError, handleOnChange, handleSubmit} = useApi({
          initialValues: initialValues,
          url: "http://localhost:3000/api/register",
          successMsg: "User registered successfully",
          errorMsg: "Error registering user",
          saveUser:true
        });

          const navigate = useNavigate();

  useEffect(() => {

        const isAuth = localStorage.getItem('user');
        if(isAuth){
            navigate("/");
        }
  },[]);
  


  return (
    <div className="register">
      <h1>Sign Up</h1>
      <input
        className="inputBox"
        type="text"
        name="name"
        placeholder="Enter Name"
        value={formData.name}
        onChange={handleOnChange}
      />
      { isError && !formData.name &&  <span className="invalid-input">Enter valid name</span> }

      <input
        className="inputBox"
        type="email"
        name="email"
        placeholder="Enter Email Address"
        value={formData.email}
        onChange={handleOnChange}
      />
      { isError && !formData.email &&  <span className="invalid-input">Enter valid email</span> }

      <input
        className="inputBox"
        type="password"
        name="password"
        placeholder="Enter Password"
        value={formData.password}
        onChange={handleOnChange}
      />

      { isError && !formData.password &&  <span className="invalid-input">Enter valid password</span> }

      <button className="appBtn" type="button" onClick={handleSubmit}>
        Sign Up
      </button>
       {message && <p>{message}</p>}
    </div>
  );
};

export default SignUp;
