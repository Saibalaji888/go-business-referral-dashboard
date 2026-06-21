import { useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const navigate = useNavigate();

  const onSubmit = async e => {
    e.preventDefault();

    const url =
      "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin";

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    };

    const response = await fetch(url, options);
    const data = await response.json();

    if (response.ok) {
      Cookies.set("jwt_token", data.data.token);
      navigate("/");
    } else {
      setErrorMsg(data.message);
    }
  };

  return (
    <div className="login-bg">
      <form className="login-card" onSubmit={onSubmit}>
        <h1>Go Business</h1>

        <p>Sign in to open your referral dashboard.</p>

        <label>Email</label>

        <input
          placeholder="you@example.com"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <label>Password</label>

        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button type="submit">
          Sign in
        </button>

        <p>{errorMsg}</p>
      </form>
    </div>
  );
};

export default Login;