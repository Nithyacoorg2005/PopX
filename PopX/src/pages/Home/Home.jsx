import { useNavigate } from "react-router-dom";
import './Home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="app">
      <div style={{ width: "300px" }} className="card">
        <h2 style={{ marginTop: "280px" }}>Welcome to PopX</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

        <button className="create-btn" onClick={() => navigate("/signup")}>
          Create Account
        </button>
        <button className="login-btn" onClick={() => navigate("/signin")}>
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Home;
