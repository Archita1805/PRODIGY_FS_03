import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Link, useNavigate } from 'react-router-dom';

export default function Cart(){
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if (token){
      api.get('/api/cart').then(r=>setCart(r.data)).catch(e=>console.error(e));
    } else {
      const local = JSON.parse(localStorage.getItem('localCart') || '[]');
      setCart({ items: local.map(i=>({ product: i.product, qty: i.qty })) });
    }
  },[]);

  const updateQty = async (productId, qty) => {
    const token = localStorage.getItem('token');
    if (token){
      await api.post('/api/cart', { productId, qty });
      const r = await api.get('/api/cart'); setCart(r.data);
    } else {
      const local = JSON.parse(localStorage.getItem('localCart') || '[]');
      const idx = local.findIndex(i=>i.productId===productId);
      if (idx>-1){ local[idx].qty = qty; localStorage.setItem('localCart', JSON.stringify(local)); setCart({ items: local.map(i=>({ product: i.product, qty: i.qty })) }); }
    }
  };

  const removeItem = async (productId) => {
    const token = localStorage.getItem('token');
    if (token){ await api.delete(`/api/cart/${productId}`); const r = await api.get('/api/cart'); setCart(r.data);} else {
      const local = JSON.parse(localStorage.getItem('localCart') || '[]').filter(i=>i.productId!==productId);
      localStorage.setItem('localCart', JSON.stringify(local)); setCart({ items: local.map(i=>({ product: i.product, qty: i.qty })) });
    }
  };

  const checkout = () => navigate('/checkout');

  if (!cart) return <div className="container">Loading cart...</div>;

  const total = cart.items.reduce((s,i)=> s + (i.product.price || 0) * i.qty, 0);

  return (
    <div className="container">
      <h2>Your Cart</h2>
      {cart.items.length===0 ? <p>Cart empty — <Link to="/">go shopping</Link></p> : (
        <div>
          {cart.items.map(i=> (
            <div key={i.product._id || i.productId} style={{ display:'flex', gap:12, marginBottom:10, alignItems:'center' }}>
              <img src={i.product.images?.[0] || i.product.image || 'https://placehold.co/120x80'} alt="" style={{ width:120, height:80, objectFit:'cover' }} />
              <div style={{ flex:1 }}>
                <Link to={`/product/${i.product._id || i.productId}`}><b>{i.product.name}</b></Link>
                <p>₹{i.product.price}</p>
              </div>
              <div>
                <input type="number" value={i.qty} min={1} onChange={e=>updateQty(i.product._id || i.productId, Number(e.target.value))} style={{ width:60 }} />
              </div>
              <div>
                <button onClick={()=>removeItem(i.product._id || i.productId)}>Remove</button>
              </div>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>
          <button onClick={checkout}>Checkout</button>
        </div>
      )}
    </div>
  );
}
