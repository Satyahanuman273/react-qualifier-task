import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <div>
        <h2 style={heading}>Signin to your PopX account</h2>

        <p style={subText}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <label style={label}>Email Address</label>
        <input style={input} placeholder="Enter email address" />

        <label style={label}>Password</label>
        <input
          style={input}
          type="password"
          placeholder="Enter password"
        />

        <button style={loginBtn} onClick={() => navigate("/account")}>
          Login
        </button>
      </div>
    </div>
  );
};

const container = {
  marginTop: "40px",
};

const heading = {
  fontWeight: "bold",
  marginBottom: "10px",
};

const subText = {
  color: "gray",
  fontSize: "14px",
  marginBottom: "20px",
};

const label = {
  fontSize: "13px",
  color: "#6c25ff",
  marginTop: "10px",
  display: "block",
};

const input = {
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const loginBtn = {
  width: "100%",
  padding: "12px",
  marginTop: "20px",
  backgroundColor: "#ccc",
  border: "none",
  borderRadius: "6px",
};

export default Login;