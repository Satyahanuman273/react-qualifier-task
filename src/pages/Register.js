import { useState } from "react";

const Register = () => {
  const [agency, setAgency] = useState("yes");

  return (
    <div style={container}>
      <h2 style={heading}>Create your PopX account</h2>

      <div style={form}>
        <label style={label}>Full Name*</label>
        <input style={input} placeholder="Marry Doe" />

        <label style={label}>Phone number*</label>
        <input style={input} placeholder="Marry Doe" />

        <label style={label}>Email address*</label>
        <input style={input} placeholder="Marry Doe" />

        <label style={label}>Password*</label>
        <input style={input} type="password" placeholder="Marry Doe" />

        <label style={label}>Company name</label>
        <input style={input} placeholder="Marry Doe" />

        <p style={{ marginTop: "15px" }}>Are you an Agency?</p>

        <div style={{ display: "flex", gap: "20px" }}>
          <label>
            <input
              type="radio"
              name="agency"
              checked={agency === "yes"}
              onChange={() => setAgency("yes")}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
              checked={agency === "no"}
              onChange={() => setAgency("no")}
            />
            No
          </label>
        </div>
      </div>

      <button style={button}>Create Account</button>
    </div>
  );
};

const container = {
  display: "flex",
  flexDirection: "column",
  height: "100%",
  justifyContent: "space-between",
};

const heading = {
  fontWeight: "bold",
  marginBottom: "10px",
};

const form = {
  flex: 1,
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
  outline: "none",
};

const button = {
  width: "100%",
  padding: "14px",
  backgroundColor: "#6c25ff",
  color: "white",
  border: "none",
  borderRadius: "6px",
  marginTop: "20px",
};

export default Register;