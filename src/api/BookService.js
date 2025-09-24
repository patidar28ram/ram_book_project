// BookService: handles API calls + localStorage persistence
import axios from 'axios';
import dayjs from 'dayjs';

const API = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com'
});

const LS_ADDED = 'bm_books_added';
const LS_EDITED = 'bm_books_edited';
const LS_DELETED = 'bm_books_deleted';
const LS_NEXT_ID = 'bm_next_id';

function _read(key){ return JSON.parse(localStorage.getItem(key) || '[]'); }
function _write(key, data){ localStorage.setItem(key, JSON.stringify(data)); }

function _getNextId(){
  let n = parseInt(localStorage.getItem(LS_NEXT_ID) || '1001', 10);
  localStorage.setItem(LS_NEXT_ID, (n+1).toString());
  return n;
}
function _randomPastISO(){
  // generate random date within last 5 years
  const days = Math.floor(Math.random()*365*5);
  return dayjs().subtract(days, 'day').format('YYYY-MM-DD');
}

export default {
  async fetchRemotePosts(){
    const res = await API.get('/posts');
    return res.data.map(p => ({
      id: p.id,
      title: p.title,
      description: p.body,
      author: `Author ${p.userId}`,
      publishedDate: _randomPastISO()
    }));
  },

  async getBooks(){
    // fetch remote then merge with local changes
    const remote = await this.fetchRemotePosts();
    const added = _read(LS_ADDED);
    const edited = _read(LS_EDITED);
    const deleted = _read(LS_DELETED);

    // apply edits to remote by id
    const editedMap = new Map(edited.map(e => [e.id, e]));
    const mergedRemote = remote
      .filter(r => !deleted.includes(r.id))
      .map(r => editedMap.has(r.id) ? { ...r, ...editedMap.get(r.id) } : r);

    return [...added, ...mergedRemote].sort((a,b)=> a.id - b.id);
  },

  async getBookById(id){
    const books = await this.getBooks();
    return books.find(b => Number(b.id) === Number(id));
  },

  async createBook(book){
    // send to API for mock response
    await API.post('/posts', {
      title: book.title,
      body: book.description,
      userId: 1
    });

    // store locally with new ID
    const added = _read(LS_ADDED);
    const newBook = {
      ...book,
      id: _getNextId()
    };
    added.unshift(newBook);
    _write(LS_ADDED, added);
    return newBook;
  },

  async updateBook(id, book){
    await API.put(`/posts/${id}`, {
      title: book.title,
      body: book.description,
      userId: 1
    });

    const added = _read(LS_ADDED);
    // if it's in added, update there
    const aIndex = added.findIndex(a => Number(a.id) === Number(id));
    if(aIndex > -1){
      added[aIndex] = { ...added[aIndex], ...book };
      _write(LS_ADDED, added);
      return added[aIndex];
    }

    // else save into edited array (or replace)
    const edited = _read(LS_EDITED);
    const idx = edited.findIndex(e => Number(e.id) === Number(id));
    if(idx > -1) edited[idx] = {...edited[idx], ...book};
    else edited.push({ id: Number(id), ...book });
    _write(LS_EDITED, edited);
    return { id, ...book };
  },

  async deleteBook(id){
    await API.delete(`/posts/${id}`);
    // if in added -> remove
    const added = _read(LS_ADDED);
    const addedIndex = added.findIndex(a => Number(a.id) === Number(id));
    if(addedIndex > -1){
      added.splice(addedIndex, 1);
      _write(LS_ADDED, added);
      return;
    }
    // else add to deleted and remove edited entries if any
    const deleted = _read(LS_DELETED);
    if(!deleted.includes(Number(id))) deleted.push(Number(id));
    _write(LS_DELETED, deleted);

    const edited = _read(LS_EDITED).filter(e => Number(e.id) !== Number(id));
    _write(LS_EDITED, edited);
  },

  clearAllLocal(){
    localStorage.removeItem(LS_ADDED);
    localStorage.removeItem(LS_EDITED);
    localStorage.removeItem(LS_DELETED);
    localStorage.removeItem(LS_NEXT_ID);
  }
};
