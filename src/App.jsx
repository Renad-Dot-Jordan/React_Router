import { Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";

const App = () => {
  return (
    <>
      <nav className="navbar navbar-dark bg-primary">
        <div className="container d-flex gap-3">
          <Link className="text-white text-decoration-none" to="/">Home</Link>
          <Link className="text-white text-decoration-none" to="/login">Login</Link>
          <Link className="text-white text-decoration-none" to="/register">Register</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<h1 className="text-center mt-5">404 NOT FOUND: The page you are looking for doesn't exist</h1>} />
      </Routes>
    </>
  );
};

export default App;