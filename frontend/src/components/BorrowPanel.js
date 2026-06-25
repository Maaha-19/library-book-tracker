import React, { useState, useEffect } from 'react';
import { borrow, members } from '../services/api';

export default function BorrowPanel({ bookList, onRefresh }) {
  const [records, setRecords] = useState([]);
  const [memberList, setMemberList] = useState([]);
  const [borrowForm, setBorrowForm] = useState({ bookId:'', memberId:'' });
  const [newMember, setNewMember] = useState({ name:'', email:'', phone:'' });

  const loadRecords = () => borrow.getAll().then(r => setRecords(r.data)).catch(()=>{});
  const loadMembers = () => members.getAll().then(r => setMemberList(r.data)).catch(()=>{});

  useEffect(() => { loadRecords(); loadMembers(); }, []);

  const addMember = async e => {
    e.preventDefault();
    await members.create(newMember);
    setNewMember({name:'',email:'',phone:''});
    loadMembers();
  };

  const handleBorrow = async e => {
    e.preventDefault();
    await borrow.borrowBook(Number(borrowForm.bookId), Number(borrowForm.memberId));
    setBorrowForm({bookId:'',memberId:''});
    loadRecords(); onRefresh();
  };

  const handleReturn = async id => {
    await borrow.returnBook(id);
    loadRecords(); onRefresh();
  };

  return (
    <div>
      <h2 style={s.heading}>Register Member</h2>
      <form onSubmit={addMember} style={s.form}>
        {['name','email','phone'].map(f=>(
          <input key={f} name={f} placeholder={f.charAt(0).toUpperCase()+f.slice(1)}
            value={newMember[f]} onChange={e=>setNewMember({...newMember,[e.target.name]:e.target.value})}
            required={f!=='phone'} style={s.input}/>
        ))}
        <button type="submit" style={s.btn}>Add Member</button>
      </form>

      <h2 style={s.heading}>Borrow a Book</h2>
      <form onSubmit={handleBorrow} style={s.form}>
        <select value={borrowForm.bookId} onChange={e=>setBorrowForm({...borrowForm,bookId:e.target.value})} required style={s.input}>
          <option value="">-- Select Available Book --</option>
          {bookList.filter(b=>b.availableCopies>0).map(b=>(
            <option key={b.id} value={b.id}>{b.title} ({b.availableCopies} left)</option>
          ))}
        </select>
        <select value={borrowForm.memberId} onChange={e=>setBorrowForm({...borrowForm,memberId:e.target.value})} required style={s.input}>
          <option value="">-- Select Member --</option>
          {memberList.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
        <button type="submit" style={s.btn}>Borrow Book</button>
      </form>

      <h2 style={s.heading}>Borrow Records ({records.length})</h2>
      {records.map(r=>(
        <div key={r.id} style={s.card}>
          <div style={{flex:1}}>
            <strong>{r.book.title}</strong> → <span style={{color:'#1B6CA8'}}>{r.member.name}</span>
            <p style={{margin:'4px 0',fontSize:'13px',color:'#555'}}>
              Borrowed: {r.borrowDate} | Due: {r.dueDate}
              {r.returnDate && ` | Returned: ${r.returnDate}`}
            </p>
            <span style={{...s.badge, background:r.status==='BORROWED'?'#fff3cd':'#d4edda',
              color:r.status==='BORROWED'?'#856404':'#155724'}}>{r.status}</span>
          </div>
          {r.status==='BORROWED' && (
            <button onClick={()=>handleReturn(r.id)} style={s.retBtn}>Mark Returned</button>
          )}
        </div>
      ))}
    </div>
  );
}

const s = {
  heading:{color:'#1B6CA8',marginBottom:'12px',marginTop:'16px'},
  form:{background:'#fff',padding:'16px',borderRadius:'10px',marginBottom:'16px',boxShadow:'0 2px 8px rgba(0,0,0,0.07)'},
  input:{display:'block',width:'100%',padding:'9px 12px',margin:'6px 0',border:'1px solid #dde',borderRadius:'7px',fontSize:'14px',boxSizing:'border-box'},
  btn:{padding:'10px 20px',background:'#1B6CA8',color:'#fff',border:'none',borderRadius:'7px',cursor:'pointer',fontWeight:'bold',marginTop:'6px'},
  card:{background:'#fff',padding:'14px',borderRadius:'10px',marginBottom:'8px',boxShadow:'0 1px 6px rgba(0,0,0,0.06)',display:'flex',justifyContent:'space-between',alignItems:'center'},
  badge:{padding:'3px 10px',borderRadius:'20px',fontSize:'12px',fontWeight:'bold'},
  retBtn:{padding:'7px 14px',background:'#d4edda',color:'#155724',border:'none',borderRadius:'6px',cursor:'pointer',fontWeight:'bold',whiteSpace:'nowrap'},
};
