import React,{useState} from 'react';
import {useLibraryStore,deriveStatus} from '../store/useLibraryStore';
export default function AdminDashboard() {
  const {seats,sessions}=useLibraryStore();
  const [floor,setFloor]=useState(1);
  const [filter,setFilter]=useState('All');
  const rows=Object.values(seats).filter(s=>s.floor===floor).map(s=>({...s,status:deriveStatus(s,sessions[s.id],Date.now())}));
  const visible=rows.filter(s=>filter==='All'||s.status===filter);
  return <main className="operations"><h1>Library operations</h1>
    <label>Floor <select value={floor} onChange={e=>setFloor(Number(e.target.value))}>{['Ground','First','Second','Third','Fourth'].map((name,i)=><option key={name} value={i+1}>{name} floor</option>)}</select></label>
    <div className="ops-counts">{['All','Available','Reserved','Occupied','Away','Maintenance'].map(status=><button key={status} aria-pressed={filter===status} onClick={()=>setFilter(status)}><strong>{status==='All'?rows.length:rows.filter(s=>s.status===status).length}</strong>{status}</button>)}</div>
    <section><h2>{filter==='All'?'All seats':filter+' seats'}</h2>
    <table><thead><tr><th>Seat</th><th>Location</th><th>Status</th></tr></thead><tbody>{visible.map(s=><tr key={s.id}><td>{s.id}</td><td>{s.nearWindow?'Window bay':s.zone==='z-left'?'West wing':'East wing'}</td><td>{s.status}</td></tr>)}</tbody></table>
    {!visible.length&&<p>No seats with this status on this floor.</p>}</section></main>;
}
