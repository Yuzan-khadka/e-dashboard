import {Link, useNavigate} from 'react-router-dom';

const Navbar = () => {
        const isAuth = localStorage.getItem('user');

        const navigate = useNavigate();

        const handleLogout = () => {
            localStorage.clear();
            navigate("/signup");
        }

    return (  
        <div>
            
            <ul className='navbar'>
                {
                    isAuth ? 
                 <>
                <div className='navbar-left'>
                <li><Link to='/'>Products</Link></li>
                <li><Link to='/add'>Add Products</Link></li>
                <li><Link to='/update/'>Update Products</Link></li>   
                <li><Link to='/profile'>Profile</Link></li>
                </div>
                <div className='navbar-right'>
                <li><Link onClick={handleLogout} to='/signup'>Logout</Link></li> 
                </div>
                </>
                :
                <div className='navbar-right'>
                <li><Link to='/login'>Login</Link></li>
                <li><Link to='/signup'>Signup</Link></li>
                </div>
                }
                </ul>
        </div>
    );
}
 
export default Navbar;