import React, { useState } from 'react';
import { books } from '../services/api';

const EMPTY = { title:'', author:'', genre:'', isbn:'', totalCopies:1, availableCopies:1 };

export default function BookPanel({ bookList, onRefresh }) {
  const [form, setForm] = useState(EMPTY);
  const [search, setSearch] = useState('');
  const handle = e => setForm({...form,[e.target.name]:e.target.value});

  const submit = async e => {
    e.preventDefault();
    await books.create({...form, totalCopies: Number(form.totalCopies), availableCopies: Number(form.totalCopies)});
    setForm(EMPTY); onRefresh();
  };
  const doSearch = async e => {
    const v = e.target.value; setSearch(v);
    if (v) { const r = await books.search(v); onRefresh(r.data); } else onRefresh();
  };
  const del = async id => { if(window.confirm('Delete book?')) { await books.delete(id); onRefresh(); } };

  return (
    <div>
      <h2 style={s.heading}>Add New Book</h2>
      <form onSubmit={submit} style={s.form}>
        {['title','author','genre','isbn'].map(f=>(
          <input key={f} name={f} placeholder={f.charAt(0).toUpperCase()+f.slice(1)}
            value={form[f]} onChange={handle} required={f!=='isbn'} style={s.input}/>
        ))}
        <input name="totalCopies" type="number" min="1" placeholder="Number of Copies"
          value={form.totalCopies} onChange={handle} style={s.input}/>
        <button type="submit" style={s.btn}>Add Book</button>
      </form>
      <input placeholder="Search by title or author..." value={search} onChange={doSearch}
        style={{...s.input, marginBottom:'16px'}}/>
      <h2 style={s.heading}>Book Catalogue ({bookList.length})</h2>
      {bookList.map(b=>(
        <div key={b.id} style={s.card}>
          <div style={s.bookIcon}>{b.title[0]}</div>
          <div style={{flex:1}}>
            <strong style={{color:'#1a1a2e'}}>{b.title}</strong>
            <p style={{margin:'3px 0',color:'#666',fontSize:'13px'}}>by {b.author} | {b.genre}</p>
            <p style={{margin:'3px 0',fontSize:'13px'}}>
              <span style={{...s.badge, background: b.availableCopies>0?'#d4edda':'#fdecea',
                color: b.availableCopies>0?'#155724':'#721c24'}}>
                {b.availableCopies > 0 ? `${b.availableCopies} Available` : 'All Borrowed'}
              </span>
              <span style={{color:'#888',fontSize:'12px',marginLeft:'8px'}}>{b.availableCopies}/{b.totalCopies} copies</span>
            </p>
          </div>
          <button onClick={()=>del(b.id)} style={s.delBtn}>Remove</button>
        </div>
      ))}
    </div>
  );
}

const s = {
  heading:{color:'#1B6CA8',marginBottom:'12px',marginTop:'8px'},
  form:{background:'#fff',padding:'16px',borderRadius:'10px',marginBottom:'16px',boxShadow:'0 2px 8px rgba(0,0,0,0.07)'},
  input:{display:'block',width:'100%',padding:'9px 12px',margin:'6px 0',border:'1px solid #dde',borderRadius:'7px',fontSize:'14px',boxSizing:'border-box'},
  btn:{padding:'10px 20px',background:'#1B6CA8',color:'#fff',border:'none',borderRadius:'7px',cursor:'pointer',fontWeight:'bold',marginTop:'6px'},
  card:{display:'flex',alignItems:'center',background:'#fff',padding:'14px',borderRadius:'10px',marginBottom:'8px',boxShadow:'0 1px 6px rgba(0,0,0,0.06)',gap:'12px'},
  bookIcon:{width:'44px',height:'44px',borderRadius:'8px',background:'#1B6CA8',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'20px',fontWeight:'bold',flexShrink:0},
  badge:{padding:'3px 10px',borderRadius:'20px',fontSize:'12px',fontWeight:'bold'},
  delBtn:{padding:'5px 12px',background:'#fdecea',color:'#c0392b',border:'none',borderRadius:'6px',cursor:'pointer'},
};
