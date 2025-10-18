import React, { useState, useContext } from "react";
import API from "../api/api";
import PostsContext from "../context/PostsContext";

export default function PostForm({ existingPost, onDone }) {
  const { dispatch } = useContext(PostsContext);
  const [title, setTitle] = useState(existingPost?.title || "");
  const [content, setContent] = useState(existingPost?.content || "");
  const [file, setFile] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title", title);
    fd.append("content", content);
    if (file) fd.append("featuredImage", file);

    // optimistic UI when creating
    if (!existingPost) {
      const temp = { _id: `temp-${Date.now()}`, title, content, author: { name: "You (pending)" } };
      dispatch({type: "ADD_POST", payload: temp});
      try {
        const res = await API.post("/posts", fd);
        dispatch({type: "UPDATE_POST", payload: res.data});
      } catch (err) {
        dispatch({type: "DELETE_POST", payload: temp._id});
        alert("Failed to create post");
      }
    } else {
      try {
        const res = await API.put(`/posts/${existingPost._id}`, fd);
        dispatch({type: "UPDATE_POST", payload: res.data});
      } catch (err) {
        alert("Failed to update post");
      }
    }
    onDone?.();
  };

  return (
    <form onSubmit={submit} style={{padding:20}}>
      <div>
        <label>Title</label><br/>
        <input required value={title} onChange={e=>setTitle(e.target.value)} />
      </div>
      <div>
        <label>Content</label><br/>
        <textarea required value={content} onChange={e=>setContent(e.target.value)} rows={10} cols={60} />
      </div>
      <div>
        <label>Featured Image</label><br/>
        <input type="file" onChange={e=>setFile(e.target.files[0])} />
      </div>
      <button type="submit">Save</button>
    </form>
  );
}
