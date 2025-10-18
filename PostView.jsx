import React, { useEffect, useState, useContext } from "react";
import API from "../api/api";
import AuthContext from "../context/AuthContext";

export default function PostView({ id }) {
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentTxt, setCommentTxt] = useState("");
  const { user } = useContext(AuthContext);

  useEffect(()=>{ API.get(`/posts/${id}`).then(r=>setPost(r.data)); API.get(`/comments?post=${id}`).then(r=>setComments(r.data)); }, [id]);

  const addComment = async () => {
    if (!user) return alert("Login to comment");
    const res = await API.post("/comments", { post: id, content: commentTxt });
    setComments([res.data, ...comments]);
    setCommentTxt("");
  };

  if (!post) return <div style={{padding:20}}>Loading...</div>;
  return (
    <div style={{padding:20}}>
      <h1>{post.title}</h1>
      <div>{post.content}</div>
      {post.featuredImage && <img src={post.featuredImage} alt="featured" style={{maxWidth:400}} />}
      <hr />
      <div>
        <h3>Comments</h3>
        {user && (<div>
          <textarea value={commentTxt} onChange={e=>setCommentTxt(e.target.value)} />
          <button onClick={addComment}>Add comment</button>
        </div>)}
        <ul>
          {comments.map(c => <li key={c._id}><b>{c.author?.name}</b>: {c.content}</li>)}
        </ul>
      </div>
    </div>
  );
}
