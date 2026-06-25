import React, { useState, useEffect } from 'react';
import BookPanel from './components/BookPanel';
import BorrowPanel from './components/BorrowPanel';
import { books } from './services/api';

export default function App() {
  const [tab, setTab] = useState('books');
  const [bookList, setBookList] = useState([]);
  const loadBooks = (data) => {
    if (data) setBookList(data);
    else books.getAll().then(r=>setBookList(r.data)).catch(()=>{});
  };
  useEffect(()=>{ loadBooks(); },[]);
  return (
    <div style={{minHeight:'100vh',background:'#f0f4f8',fontFamily:'Arial,sans-serif'}}>
      <header style={{background:'linear-gradient(135deg,#1B6CA8,#0d4f8c)',color:'#fff',padding:'28px',textAlign:'center'}}>
        <h1 style={{margin:0,fontSize:'26px'}}>Library Book Tracker</h1>
        <p style={{margin:'6px 0 0',opacity:0.8,fontSize:'14px'}}>Spring Boot + ReactJS | Hibernate JPA</p>
      </header>
      <nav style={{background:'#fff',boxShadow:'0 2px 4px rgba(0,0,0,0.08)',display:'flex',justifyContent:'center',gap:'8px',padding:'12px'}}>
        {[['books','Books'],['borrow','Borrow & Return']].map(([t,l])=>(
          <button key={t} onClick={()=>setTab(t)}
            style={{padding:'8px 24px',border:'none',borderRadius:'8px',cursor:'pointer',fontWeight:'bold',
              background:tab===t?'#1B6CA8':'#f0f4f8',color:tab===t?'#fff':'#555'}}>
            {l}
          </button>
        ))}
      </nav>
      <div style={{maxWidth:'800px',margin:'0 auto',padding:'28px 16px'}}>
        {tab==='books'?<BookPanel bookList={bookList} onRefresh={loadBooks}/>:<BorrowPanel bookList={bookList} onRefresh={loadBooks}/>}
      </div>
    </div>
  );
}
