

import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";
function Login() {
  const { auth, login, logout } = useContext(AuthContext);
  return (
    <div>
      <h1>Login Page</h1>
      <p>Auth Status: {auth ? "Yes" : "No"}</p>
      <button onClick={login} disabled={auth}>
        Login
      </button>
      <hr />
      <button onClick={logout} disabled={!auth}>
        Logout
      </button>
    </div>
  );
}

export default Login;
