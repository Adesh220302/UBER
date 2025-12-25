import React from "react";
import { Routes, Route } from "react-router-dom";

import Start from "./pages/Start";
import UserSignup from "./pages/UserSignup";
// import Home from "./pages/Home";
import Captainlogin from "./pages/Captainlogin";
import UserLogin from "./pages/UserLogin";
import CaptainSignup from "./pages/CaptainSignup";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Start />} />
      <Route path="/login" element={<UserLogin />} />
      <Route path="/signup" element={<UserSignup />} />
      <Route path="/captain-login" element={<Captainlogin />} />
      <Route path="/captain-singup" element={<CaptainSignup />} />
      {/* <Route path="/home" element={<Home />} /> */}
    </Routes>
  );
};

export default App;
