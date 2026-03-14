import { useNavigate } from "react-router-dom";

function Signup() {

  return (
    <div className="container">

      <h2>Create your PopX account</h2>

      <label>Full Name <span className="required">*</span></label>
      <input placeholder="Full Name" />

      <label> Phone Number <span className="required">*</span></label>
      <input placeholder="Phone number" />

      <label>Email Address <span className="required">*</span></label>
      <input placeholder="Email address" />

      <label>Password <span className="required">*</span></label>
      <input type="password" placeholder="Password" />

     <label>Company Name</label>
     <input placeholder="Company name" />

<div className="radio-group">

  <p>Are you an Agency?</p>

  <div className="radio-options">

    <label>
      <input type="radio" name="agency" /> Yes
    </label>

    <label>
      <input type="radio" name="agency" /> No
    </label>

  </div>

</div>

<button>Create Account</button>

</div>
)
}

export default Signup