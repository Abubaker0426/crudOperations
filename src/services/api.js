import axios from 'axios';

const API = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // Free fake API
  // baseURL: `http://localhost:7000/users`, // Free fake API
  timeout: 5000,
});

export default {
  // GET all posts
  getPosts: () => API.get('/posts'),
  
  // GET single post
  getPost: (id) => API.get(`/posts/${id}`),
  
  // CREATE new post
  createPost: (post) => API.post('/posts', post),
  
  // UPDATE post
  updatePost: (id, updatedPost) => API.put(`/posts/${id}`, updatedPost),
  
  // DELETE post
  deletePost: (id) => API.delete(`/posts/${id}`),
};