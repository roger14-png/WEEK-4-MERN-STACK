import React, { useEffect, useContext, useState } from "react";
import API from "../api/api";
import PostsContext from "../context/PostsContext";
import { Link } from "react-router-dom";

export default function PostList(){
  const { state, dispatch } = useContext(PostsContext);
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetch = async () => {
      const res = await API.get(`/posts?search=${encodeURIComponent(q)}&page=${page}&limit=8`);
      dispatch({ type: "SET_POSTS", payload: res.data });
    };
    fetch();
  }, [q, page]);

  return (
    <div style={{padding:20}}>
      <h1>MERN Blog - Posts</h1>
      <div style={{marginBottom:10}}>
        <input placeholder="Search posts..." value={q} onChange={e=>setQ(e.target.value)} />
        <Link to="/create" style={{marginLeft:10}}>Create post</Link>
      </div>
      <ul>
        {state.posts.map(p=>(
          <li key={p._id}>
            <Link to={`/post/${p._id}`}>{p.title}</Link> — <small>{p.author?.name}</small>
          </li>
        ))}
      </ul>
      <div style={{marginTop:10}}>
        Page {state.page} of {Math.max(1, Math.ceil(state.total/8))}
        <div>
          <button onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</button>
          <button onClick={()=>setPage(p=>p+1)}>Next</button>
        </div>
      </div>
    </div>
  );
}
