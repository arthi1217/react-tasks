import React, { useState } from "react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [data, setData] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const regex = /^\S+@\S+\.\S+$/;
    if (!regex.test(email)) return alert("Invalid email");
    setData({ email, password });
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <br />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button>Login</button>
      </form>

      {data && (
        <div>
          <h4>User Data</h4>
          <p>{data.email}</p>
          <p>{data.password}</p>
        </div>
      )}
    </div>
  );
};

export default Login;