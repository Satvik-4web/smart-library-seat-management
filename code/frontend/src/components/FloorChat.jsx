import React, {useEffect, useRef, useState} from 'react';

export default function FloorChat({floor, studentId, close}) {
  const [rows,setRows]=useState(null);
  const [draft,setDraft]=useState('');
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const list=useRef(null);
  const follow=useRef(true);
  const url='/api/floors/'+floor+'/chat';

  useEffect(()=>{
    const controller=new AbortController();
    let timer;
    async function refresh(){
      try {
        const response=await fetch(url,{signal:controller.signal,cache:'no-store'});
        if(!response.ok) throw new Error();
        const data=await response.json();
        setRows(previous=>previous?.at(-1)?.id > data.at(-1)?.id ? previous : data);
        setError(old=>old==='Chat is reconnecting…'?'':old);
      } catch {
        if(!controller.signal.aborted) setError('Chat is reconnecting…');
      } finally {
        if(!controller.signal.aborted) timer=setTimeout(refresh,2000);
      }
    }
    refresh();
    return ()=>{controller.abort();clearTimeout(timer)};
  },[url]);
  useEffect(()=>{
    if(follow.current && list.current) list.current.scrollTop=list.current.scrollHeight;
  },[rows?.at(-1)?.id]);

  async function send(event){
    event.preventDefault();
    if(!draft.trim() || busy) return;
    setBusy(true);
    try {
      const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({studentId,message:draft.trim()})});
      if(!response.ok) throw new Error();
      const row=await response.json();
      follow.current=true;
      setRows(old=>[...(old||[]).filter(item=>item.id!==row.id),row].sort((a,b)=>a.id-b.id).slice(-100));
      setDraft('');setError('');
    } catch {setError('Message could not be sent. Try again.')}
    finally {setBusy(false)}
  }

  return <section aria-label={'Floor '+floor+' chat'} className="floor-chat">
    <header><strong>F{floor} · Floor chat</strong><button aria-label="Close floor chat" onClick={close}>Close</button></header>
    <div ref={list} className="floor-chat-log" role="log" onScroll={()=>{const el=list.current;follow.current=el.scrollHeight-el.scrollTop-el.clientHeight<40}}>
      {rows===null?'Loading messages…':!rows.length?'Start the conversation on this floor.':rows.map(row=><article key={row.id}><small>{row.sender===studentId?'You':row.sender} · {new Date(row.sent_at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</small><p>{row.message}</p></article>)}
    </div>
    {error&&<p role="status">{error}</p>}
    <form onSubmit={send}><input aria-label="Floor chat message" maxLength={500} disabled={busy} placeholder={'Message F'+floor+'…'} value={draft} onChange={e=>setDraft(e.target.value)}/><button disabled={busy||!draft.trim()}>Send</button></form>
  </section>
}
