import { useEffect, useRef, useState } from 'react';
import { BookOpen, MagnifyingGlass, ArrowRight, X } from '@phosphor-icons/react';
import { catalogue } from '../data/bookCatalogue';

export default function BookFinder({ onClose, onLocate, floorNames }) {
  const dialog = useRef(null);
  const [query, setQuery] = useState('');
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  const terms = query.toLowerCase().trim().split(/\s+/);
  const matches = catalogue.filter(book => {
    const text = [book.title, book.author, book.subject].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
  return <dialog ref={dialog} className="book-dialog" aria-labelledby="book-heading" onCancel={onClose}>
    <header><BookOpen size={30}/><h2 id="book-heading">Find a book</h2><button aria-label="Close book finder" onClick={onClose}><X size={20}/></button></header>
    <p>Explore a sample catalogue with shelf locations in the digital twin.</p>
    <label><MagnifyingGlass size={20}/><input autoFocus type="search" aria-label="Search by title, author or subject" placeholder="Title, author or subject" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    <small role="status">{matches.length} {matches.length === 1 ? 'title' : 'titles'}</small>
    <ul>{matches.map(book=><li key={book.title}><button aria-label={'Locate '+book.title+' in 3D'} onClick={()=>onLocate(book)}>
      <span><strong>{book.title}</strong><span>{book.author}</span><small>{floorNames[book.floor].split(' ')[0]} floor · Shelf {book.shelf}</small></span><ArrowRight size={19}/>
    </button></li>)}</ul>
    {!matches.length && <p>Try a different title, author or subject.</p>}
  </dialog>;
}
