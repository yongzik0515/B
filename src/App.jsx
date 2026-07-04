import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createGlobalStyle } from "styled-components";
import { PreferenceProvider } from "./PreferenceContext";
import Home from "./page/home";
import Location from "./page/location";
import Category from "./page/category";
import Dislike from "./page/dislike";
import Spicy from "./page/spicy";
import Salty from "./page/salty";
import Sweet from "./page/sweet";
import Greasy from "./page/greasy";
import Recommend from "./page/recommend";

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }
  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background-color: #f0f2f5; 
    display: flex;
    justify-content: center; 
    align-items: center;
    min-height: 100vh;
  }
`;

const App = () => {
  return (
    <>
      <PreferenceProvider>
        <GlobalStyle />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/location" element={<Location />} />
            <Route path="/category" element={<Category />} />
            <Route path="/dislike" element={<Dislike />} />
            <Route path="/spicy" element={<Spicy />} />
            <Route path="/salty" element={<Salty />} />
            <Route path="/sweet" element={<Sweet />} />
            <Route path="/greasy" element={<Greasy />} />
            <Route path="/recommend" element={<Recommend />} />
          </Routes>
        </BrowserRouter>
      </PreferenceProvider>
    </>
  );
};

export default App;
