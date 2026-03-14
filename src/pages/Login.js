import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div className="container">

      <h2>Signin to your PopX account</h2>

      <input placeholder="Email Address" />

      <br/><br/>

      <input type="password" placeholder="Password"/>

      <br/><br/>

      <button onClick={() => navigate("/account")}>
        Login
      </button>

    </div>
  );
}

export default Login;