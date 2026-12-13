import React from "react";
import { Routes, Route } from "react-router-dom";
import FooterBottom from "./components/footer/FooterBottom";
import Navbar from "./components/navbar/Navbar";
import Projects from "./components/projects/Projects";
import AdminPanel from "./pages/admin/AdminPanel";

function Home() {
  return (
    <>
      <Projects />
      <FooterBottom />
    </>
  );
}

function App() {
  return (
    <div className="w-full min-h-screen bg-bodyColor text-lightText px-4">
      <Navbar />
      <div className="max-w-screen-xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
