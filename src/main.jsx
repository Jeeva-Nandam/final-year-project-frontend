// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import {BrowserRouter} from 'react-router'
// import {Toaster} from 'react-hot-toast'

// createRoot(document.getElementById('root')).render(
 
//     <BrowserRouter>
//     <App />
//     <Toaster />
//     </BrowserRouter>
  
// )

// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import { GoogleOAuthProvider } from "@react-oauth/google";
// import { Toaster } from "react-hot-toast";

// import App from "./App";
// import "./index.css";

// ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
//   <React.StrictMode>
//     <GoogleOAuthProvider clientId="76308496336-csoupeam0u2564mqlcbm0hlmcjs1tcrl.apps.googleusercontent.com">
//       <BrowserRouter>
//         <App />
//         <Toaster position="top-right" reverseOrder={false} />
//       </BrowserRouter>
//     </GoogleOAuthProvider>
//   </React.StrictMode>
// );

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Toaster } from "react-hot-toast";

import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId="76308496336-csoupeam0u2564mqlcbm0hlmcjs1tcrl.apps.googleusercontent.com">
      <BrowserRouter>
        <App />
        <Toaster position="top-right" reverseOrder={false} />
      </BrowserRouter>
    </GoogleOAuthProvider>
  </React.StrictMode>
);
