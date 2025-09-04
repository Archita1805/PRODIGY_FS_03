import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar(){
  const navigate = useNavigate();
  const logout = ()=>{ localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/'); };
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  return (
    <nav style={{ display:'flex', padding: '12px 20px', borderBottom: '1px solid #eee', alignItems:'center', background:'#fff' }}>
      <div className="container" style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div><Link to="/">LocalStore</Link></div>
        <div>
          <Link to="/cart" style={{ marginRight: 12 }}>Cart</Link>
          {user ? (
            <>
              <span style={{ marginRight: 10 }}>{user.name}</span>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ marginRight: 10 }}>Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
