// import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import "./css/App.css";
import MovieCard from "./Components/MovieCard";
import Home from "./pages/Home";
import Favorite from "./pages/Favorite";
import Navbar from "./Components/NavBar";

function App() {
  // const movienumber=1;

  return (
    <div>
      <Navbar/>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Favorite" element={<Favorite/>}/>
        </Routes>
      </main>
    </div>
    //   <>
    //     <Home/>

    //     {movienumber===1 ?( <MovieCard movie={{title:"Tims film",released_date: "2024"}}/>):
    //     (
    //             <MovieCard movie={{title:"Will film",released_date: "2021"}}/>)
    // }
    //   </>
  );
}

export default App;
