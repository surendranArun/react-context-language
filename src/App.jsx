import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { LanguageProvider } from "./LanguageContext";
import LanguageToggle from "./LanguageToggle";
import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";

const App = () => {
  return (
    <LanguageProvider>
      <Router>
        <div style={{ padding: 20 }}>
          <LanguageToggle />
          <nav style={{ marginTop: 10 }}>
            <Link to="/">Page 1</Link> | <Link to="/page2">Page 2</Link> | <Link to="/page3">Page 3</Link>
          </nav>
          <Routes>
            <Route path="/" element={<Page1 />} />
            <Route path="/page2" element={<Page2 />} />
            <Route path="/page3" element={<Page3 />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
};

export default App;