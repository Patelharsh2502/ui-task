function SignupForm() {
  return (
    <form>
      <div className="form-group">
        <label>Email</label>
        <input type="email" placeholder="Enter your email" />
      </div>
      <div className="form-group">
        <label>FullName</label>
        <input type="text" placeholder="Enter your full name" />
      </div>
      <div className="form-group">
        <label>Password</label>
        <input type="password" placeholder="Enter your password" />
      </div>
      <button type="submit" className="btn">Sign up</button>
    </form>
  );
}

export default SignupForm;
