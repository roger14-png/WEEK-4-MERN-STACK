import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PostsProvider } from "./context/PostsContext";
import Dashboard from "./pages/Dashboard";
import PostsManager from "./pages/PostsManager";
import PostForm from "./pages/PostForm";
import PostView from "./pages/PostView";
import Login from "./pages/Login";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import './index.css';

function App(){
  return (
    <AuthProvider>
      <PostsProvider>
        <div className="min-h-screen flex bg-gray-50">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Topbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/posts" element={<PostsManager />} />
                <Route path="/post/:id" element={<PostViewWrapper />} />
                <Route path="/create" element={<PostFormWrapper />} />
                <Route path="/login" element={<Login />} />
              </Routes>
            </main>
          </div>
        </div>
      </PostsProvider>
    </AuthProvider>
  );
}

function PostViewWrapper(){ 
  const { id } = useParams();
  return <PostView id={id} />;
}

function PostFormWrapper(){ return <PostForm onDone={()=>window.location.href='/'} />; }

createRoot(document.getElementById("root")).render(<BrowserRouter><App /></BrowserRouter>);
