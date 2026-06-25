import axios from 'axios';
const BASE = 'http://localhost:8080/api';
export const books = {
  getAll: () => axios.get(`${BASE}/books`),
  create: (b) => axios.post(`${BASE}/books`, b),
  update: (id,b) => axios.put(`${BASE}/books/${id}`, b),
  delete: (id) => axios.delete(`${BASE}/books/${id}`),
  search: (q) => axios.get(`${BASE}/books/search?q=${q}`),
};
export const members = {
  getAll: () => axios.get(`${BASE}/members`),
  create: (m) => axios.post(`${BASE}/members`, m),
};
export const borrow = {
  getAll: () => axios.get(`${BASE}/borrow`),
  getActive: () => axios.get(`${BASE}/borrow/active`),
  borrowBook: (bookId, memberId) => axios.post(`${BASE}/borrow/borrow`, { bookId, memberId }),
  returnBook: (id) => axios.put(`${BASE}/borrow/return/${id}`),
};
