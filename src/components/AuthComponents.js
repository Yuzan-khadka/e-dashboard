import {Navigate, Outlet } from "react-router-dom";

const AuthComponents = () => {
    const isAuth = localStorage.getItem('user');
    return isAuth ? <Outlet /> : <Navigate to='/signup'/>;
}
export default AuthComponents;