import React, { useState, useEffect } from 'react';
import API from '../services/api';
import '../App.css';

const PostManager = () => {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState({ title: '', body: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await API.getPosts();
        setPosts(response.data);
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    };

    fetchPosts();
  }, []);

  const handleCreate = async () => {
    if (!newPost.title.trim() || !newPost.body.trim()) return;

    try {
      const response = await API.createPost({
        title: newPost.title,
        body: newPost.body,
        userId: 1,
      });

      setPosts([response.data, ...posts]);
      setNewPost({ title: '', body: '' });
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const handleUpdate = async () => {
    if (!newPost.title.trim() || !newPost.body.trim() || editingId === null) return;

    try {
      const response = await API.updatePost(editingId, {
        title: newPost.title,
        body: newPost.body,
        userId: 1,
      });

      setPosts(posts.map((post) => (post.id === editingId ? response.data : post)));
      setNewPost({ title: '', body: '' });
      setEditingId(null);
    } catch (error) {
      console.error('Error updating post:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.deletePost(id);
      setPosts(posts.filter((post) => post.id !== id));
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  const startEditing = (post) => {
    setEditingId(post.id);
    setNewPost({ title: post.title, body: post.body });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setNewPost({ title: '', body: '' });
  };

  return (
    <div className="mainContainer">
      <div className="inputContainer">
        <h2>{editingId ? 'Edit Post' : 'Create New Post'}</h2>

        <input
          type="text"
          placeholder="Title"
          value={newPost.title}
          onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
          className="enteryFiled"
        />
        <textarea
          placeholder="Body"
          value={newPost.body}
          onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
          className="enteryFiled"
        />
        <div className="buttonRow">
          <button onClick={editingId ? handleUpdate : handleCreate} className="btn">
            {editingId ? 'Update Post' : 'Create Post'}
          </button>
          {editingId ? (
            <button onClick={cancelEditing} className="btn secondaryBtn">
              Cancel
            </button>
          ) : null}
        </div>
      </div>

      <h2>All Posts</h2>
      <div className="postsList">
        {posts.map((post) => (
          <div key={post.id} className="postCard">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <div className="buttonRow">
              <button onClick={() => startEditing(post)} className="btn secondaryBtn">
                Edit
              </button>
              <button onClick={() => handleDelete(post.id)} className="btn dangerBtn">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostManager;