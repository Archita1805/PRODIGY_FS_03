import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ProductPage(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  useEffect(()=>{ api.get(`/api/products/${id}`).then(r=>setProduct(r.data)).catch(console.error); },[id]);

  const addToCart = async ()=>{
    try {
      const token = localStorage.getItem('token');
      if (token){
        await api.post('/api/cart', { productId: id, qty });
        navigate('/cart');
      } else {
        const cart = JSON.parse(localStorage.getItem('localCart') || '[]');
        const idx = cart.findIndex(i=>i.productId===id);
        if (idx>-1) cart[idx].qty = qty; else cart.push({ productId: id, qty, product: product });
        localStorage.setItem('localCart', JSON.stringify(cart));
        navigate('/cart');
      }
    } catch (err) { console.error(err); }
  };

  if (!product) return <div className="container">Loading...</div>;
  return (
    <div className="container">
      <div style={{display:'flex', gap:20}}>
        <img src={product.images?.[0]||'https://placehold.co/600x400'} alt="" style={{ width:400, height:300, objectFit:'cover' }} />
        <div>
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>₹{product.price}</p>
          <div>
            Qty: <input type="number" value={qty} min={1} onChange={e=>setQty(Number(e.target.value))} style={{ width:60 }} />
          </div>
          <div style={{ marginTop:10 }}>
            <button onClick={addToCart}>Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
