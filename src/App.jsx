import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import Movie from "./components/movie";
import HomePage from "./components/homepage";

function App() {
  const [currentId, setCurrentId] = useState(1)
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage setCurrentId={setCurrentId} />} />
          <Route path="/movie" element={<Movie currentId={currentId} />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
