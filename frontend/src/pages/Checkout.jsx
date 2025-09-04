import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Checkout(){
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();

  const submit = async (e) =>{
    e.preventDefault();
    try{
      const res = await api.post('/api/orders', { shippingAddress: { name, address, city, phone }});
      alert('Order placed: ' + res.data._id);
      navigate('/');
    } catch(err) { alert(err.response?.data?.msg || 'Checkout failed'); }
  };

  return (
    <div className="container">
      <h2>Checkout</h2>
      <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:8, maxWidth:500 }}>
        <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Address" value={address} onChange={e=>setAddress(e.target.value)} />
        <input placeholder="City" value={city} onChange={e=>setCity(e.target.value)} />
        <input placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} />
        <button type="submit">Place order</button>
      </form>
    </div>
  );
}
