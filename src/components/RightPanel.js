import SignupForm from './SignupForm';

function RightPanel() {
  return (
    <>
    <div class="right">
        <h2>Let’s get started<br/>with a few simple steps</h2>
        <SignupForm/>
        <p class="terms">
            By signing up, you agree to our <a href="#">Terms of Service</a>. <br/>
            Already have an account? <a class="login" href="#">Log in</a>
          </p>
      </div>
  </>
  );
}

export default RightPanel;
