import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './Navbar';
import Profile from './components/Profile';
import Products from './components/Products';
import AddProducts from './components/AddProducts';
import UpdateProducts from './components/UpdateProducts';
import Logout from './components/Logout';
import Footer from './components/Footer';
import SignUp from './components/SignUp';
import AuthComponents from './components/AuthComponents';
import Login from './components/Login';
 
function App() {
  return (
    <div className="App">
     <BrowserRouter>
     <Navbar/>
     <Routes>
          <Route element={<AuthComponents/>}>
                <Route path="/" element={<Products />} />
                <Route path="/add" element={<AddProducts />} />
                <Route path="/update" element={<UpdateProducts />} />
                <Route path="/update/:id" element={<UpdateProducts />} />
                <Route path="/logout" element={<Logout />} />
                <Route path="/profile" element={<Profile />} />
          </Route>
                <Route path="/signup" element={<SignUp/>} />
                <Route path="/login" element={<Login/>} />
      </Routes>
      
      </BrowserRouter>
      <Footer/>
    </div>
  );
}

export default App;
