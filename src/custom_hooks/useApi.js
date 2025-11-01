import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const useApi = ({
  initialValues,
  url,
  successMsg,
  errorMsg,
  saveUser = false,
  method = "POST",
}) => {
  const [formData, setFormData] = useState(() => initialValues);
  const [message, setMessage] = useState("");
  const [isError, setError] = useState(false);

  useEffect(() => {
    setFormData(initialValues);
  }, [initialValues]);

  const navigate = useNavigate();

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setFormData((values) => ({ ...values, [name]: value }));
  };

  const handleSubmit = async ({ userId = "" } = {}) => {
    const isFormFilled = Object.values(formData).every(
      (value) => String(value).trim() !== ""
    );
   
    if (isFormFilled) {
     
      try {
        const body = { ...formData, userId };

        const response = await fetch(url, {
          method: method,
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        });

        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        setMessage(successMsg);
        setFormData(initialValues);
        setError(false);

        if (saveUser) {
          localStorage.setItem("user", JSON.stringify(result));
          setTimeout(() => navigate("/"), 100);
        }

        if(method === "PATCH"){
            setTimeout(() => navigate("/"), 100);
        }
      } catch (err) {
        setMessage(`${errorMsg} : ${err.message}`);
      }
    } else {
      setError(true);
      //   setMessage("Empty fields. Please fill the fields with valid details");
      // return false;
    }
  };
  return {
    formData,
    isError,
    message,
    handleOnChange,
    handleSubmit,
  };
};
