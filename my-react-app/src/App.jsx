import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import "./App.css";

function App() {
  return (
    <div classNape="App">
      {/* Navigation Menu */}
      <nav style={{textAlign: "center", margin: "20px"}}>
        <Link to="/" style={{ margin: "10px" }}>Home</Link>
        <Link to="/about" style={{margin: "10px" }}> About</Link>
        <Link to="/contact" style={{margin: "10px" }}> Contact</Link>
      </nav>

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element = {<About />} />
        <Route path="/contact" element = {<Contact />} />
      </Routes>
    </div>
  );
}

export default App;