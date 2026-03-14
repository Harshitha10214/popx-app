import { useNavigate } from "react-router-dom";

function Welcome() {

  const navigate = useNavigate();

  return (
    <div className="container">
    
      <h2>Welcome to PopX</h2>

      <p>Lorem ipsum dolor sit amet</p>

      <button onClick={() => navigate("/signup")}>
        Create Account
      </button>

      <br/><br/>

      <button onClick={() => navigate("/login")}>
        Already Registered? Login
      </button>

    </div>
  );
}

export default Welcome;