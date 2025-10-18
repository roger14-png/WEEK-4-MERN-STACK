import React, { createContext, useReducer } from "react";

const PostsContext = createContext();
const initialState = { posts: [], total: 0, page: 1 };

function reducer(state, action) {
  switch(action.type) {
    case "SET_POSTS": return {...state, posts: action.payload.items, total: action.payload.total, page: action.payload.page};
    case "ADD_POST": return {...state, posts: [action.payload, ...state.posts]};
    case "UPDATE_POST": return {...state, posts: state.posts.map(p => p._id===action.payload._id ? action.payload : p)};
    case "DELETE_POST": return {...state, posts: state.posts.filter(p => p._id !== action.payload)};
    default: return state;
  }
}

export const PostsProvider = ({children}) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <PostsContext.Provider value={{state, dispatch}}>{children}</PostsContext.Provider>;
};

export default PostsContext;
