import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@contexts/LanguageContext";
import Signup from "@components/Signup";
import Landing from "@components/Landing";
import "./i18n"; // Initialize i18n

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Signup />} />
          <Route path="/landing" element={<Landing />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
