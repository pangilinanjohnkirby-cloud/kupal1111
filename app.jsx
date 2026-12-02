
import React from "react";
import { Routes, Route } from "react-router-dom";

import Layout from "./Layout.jsx";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Menu from "./Menu.jsx";
import Team from "./Team.jsx";
import Contact from "./Contact.jsx";
import NotFound from "./NotFound.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
