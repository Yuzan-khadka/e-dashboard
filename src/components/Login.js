import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApi } from "../custom_hooks/useApi";

const Login = () => {
  const initialValues = {
    email: "",
    password: "",
  };

   const {formData, message, isError, handleOnChange, handleSubmit} = useApi({
      initialValues: initialValues,
      url: "http://localhost:3000/api/login",
      successMsg: "User logged in successfully",
      errorMsg: "Error logging in",
      saveUser:true
    });

      const navigate = useNavigate();

  useEffect(()=> {
    const isAuth = localStorage.getItem('user');
        if(isAuth){
            navigate("/");
        }

  },[])

  return (
    <div className="login">
      <h1>Login</h1>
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
        Login
      </button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default Login;
