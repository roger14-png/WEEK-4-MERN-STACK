import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function Dashboard(){
  const [stats, setStats] = useState(null);

  useEffect(()=>{
    API.get('/admin/stats').then(r=>setStats(r.data)).catch(()=>{});
  },[]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="text-sm text-gray-500">Posts</div>
          <div className="text-2xl font-bold">{stats?.posts ?? '—'}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Comments</div>
          <div className="text-2xl font-bold">{stats?.comments ?? '—'}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Categories</div>
          <div className="text-2xl font-bold">{stats?.categories ?? '—'}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Users</div>
          <div className="text-2xl font-bold">{stats?.users ?? '—'}</div>
        </div>
      </div>
    </div>
  );
}
