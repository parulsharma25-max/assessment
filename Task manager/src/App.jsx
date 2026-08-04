import Navbar from "./Component/Navbar";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Tasks from "./Pages/Tasks";

import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Tasks" element={<Tasks />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </>
  );
}

export default App;