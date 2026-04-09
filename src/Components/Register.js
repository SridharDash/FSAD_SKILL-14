import { useState } from "react";

function Register() {
  const [user, setUser] = useState({ username: "", password: "" });

  const handleRegister = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
      });

      if (!res.ok) {
        alert("Registration failed");
        return;
      }

      alert("Registered successfully");
      window.location.href = "/";
    } catch (error) {
      console.error(error);
      alert("Unable to connect to the server. Make sure the backend is running on localhost:8080.");
    }
  };

  return (
    <div>
      <h2>Register</h2>

      <input placeholder="Username"
        onChange={e => setUser({...user, username: e.target.value})}/>

      <input type="password" placeholder="Password"
        onChange={e => setUser({...user, password: e.target.value})}/>

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;
