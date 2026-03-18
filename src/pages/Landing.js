import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Welcome to PopX</h2>
      <p>Lorem ipsum dolor sit amet</p>

      <button onClick={() => navigate("/register")}>
        Create Account
      </button>

      <button onClick={() => navigate("/login")}>
        Login
      </button>
    </div>
  );
};

export default Landing;