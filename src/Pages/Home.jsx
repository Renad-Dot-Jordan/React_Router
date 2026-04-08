import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container text-center mt-5">
      <h1>Welcome!</h1>
      <p className="text-muted">Please login or register to continue</p>
      <Link to="/login" className="btn btn-primary me-2">Login</Link>
      <Link to="/register" className="btn btn-outline-primary">Register</Link>
    </div>
  );
};

export default Home;