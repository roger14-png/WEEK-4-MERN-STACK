import React, { useEffect, useState } from 'react';
import API from '../api/api';
import { Link } from 'react-router-dom';

export default function PostsManager(){
  const [posts, setPosts] = useState([]);

  useEffect(()=>{
    API.get('/posts?limit=50').then(r=>setPosts(r.data.items || [])).catch(()=>{});
  },[]);

  const remove = async (id) => {
    if (!confirm('Delete post?')) return;
    await API.delete(`/posts/${id}`);
    setPosts(posts.filter(p=>p._id !== id));
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Posts</h1>
        <Link to="/create" className="px-4 py-2 bg-indigo-600 text-white rounded">Create</Link>
      </div>
      <div className="card">
        <table className="w-full">
          <thead className="text-left text-sm text-gray-600">
            <tr><th>Title</th><th>Author</th><th>Created</th><th></th></tr>
          </thead>
          <tbody>
            {posts.map(p=>(
              <tr key={p._id} className="border-t">
                <td className="py-2">{p.title}</td>
                <td className="py-2">{p.author?.name}</td>
                <td className="py-2">{new Date(p.createdAt).toLocaleString()}</td>
                <td className="py-2 text-right">
                  <Link to={`/post/${p._id}`} className="mr-2 text-sm text-indigo-600">View</Link>
                  <button onClick={()=>remove(p._id)} className="text-sm text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
