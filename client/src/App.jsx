import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Create from "./pages/Create";
import Edit from "./pages/Edit";
import Single from "./pages/Single";
import Dashboard from "./pages/Dashboard"; // <-- MAKE SURE THIS IMPORT IS HERE
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/create" element={<Create />} />
        <Route path="/edit/:id" element={<Edit />} />
        <Route path="/snippet/:id" element={<Single />} />
        <Route path="/dashboard" element={<Dashboard />} /> {/* <-- AND THIS ROUTE */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;