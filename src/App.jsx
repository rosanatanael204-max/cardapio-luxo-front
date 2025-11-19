import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Cardapio from "./pages/cardapio";
import Vinhos from "./pages/Vinhos";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cardapio" element={<Cardapio />} />
        <Route path="/vinhos" element={<Vinhos />} />
      </Routes>
      <Footer />
    </Router>
  );
}
