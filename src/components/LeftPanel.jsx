export default function LeftPanel() {
  return (
    <div className="left-panel">
      {/* Top navigation area */}
      <div className="top-nav">
        <button className="back-arrow">←</button>
        <span className="sign-in-link">Already member? <a href="#">Sign in LEWYsssssssd</a></span>
      </div>

      {/* Main form area */}
      <div className="form-wrapper">
        <h1>Sign Up</h1>
        <p className="subtitle">Secure Your Communications with Easymail</p>

        <form>
          <div className="input-group">
            <input type="text" placeholder="Daniel Ahmadi" />
          </div>
          <div className="input-group">
            <input type="email" placeholder="11Danielahmadi@gmail.com" />
          </div>
          <div className="input-group">
            <input type="password" placeholder="••••••••" />
          </div>
          
          <ul className="password-rules">
            <li>Least 8 characters</li>
            <li>Least one number (0-9) or a symbol</li>
            <li>Lowercase (a-z) and uppercase (A-Z)</li>
          </ul>

          <div className="input-group">
            <input type="password" placeholder="Re-Type Password" />
          </div>

          <div className="action-row">
            <button type="submit" className="signup-btn">Sign Up →</button>
            <span className="or-text">Or</span>
            <div className="social-buttons">
               <button type="button" className="social-btn facebook">f</button>
               <button type="button" className="social-btn google">G</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}