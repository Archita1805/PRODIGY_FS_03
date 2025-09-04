import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link } from 'react-router-dom';

export default function Home(){
  const [products, setProducts] = useState([]);
  useEffect(()=>{ api.get('/api/products').then(r=>setProducts(r.data.products)).catch(e=>console.error(e)); },[]);

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map(p=> (
          <div className="card" key={p._id}>
            <Link to={`/product/${p._id}`}>
              <img src={p.images?.[0]||'https://placehold.co/400x260'} alt={p.name} style={{ width:'100%', height:150, objectFit:'cover' }}/>
              <h4>{p.name}</h4>
            </Link>
            <p>₹{p.price}</p>
            <Link to={`/product/${p._id}`}><button>View</button></Link>
          </div>
        ))}
      </div>
    </div>
  );
}
