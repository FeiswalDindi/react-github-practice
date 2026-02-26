import { useState } from 'react';
import './App.css';

function App() {
  // This state acts as our "memory" to check if the user is logged in
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // If they are logged in, show the Main Page
  if (isLoggedIn) {
    return (
      <div className="container">
        <h2>Main Dashboard</h2>
        <p>You have successfully logged in!</p>
        <button onClick={() => setIsLoggedIn(false)}>Log out</button>
      </div>
    );
  }

  // If they are NOT logged in, show the Login Page
  return (
    <div className="container">
      <h2>Welcome Back</h2>
      {/* When the form submits, we prevent the page from refreshing and set login to true */}
      <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }}>
        <input type="text" placeholder="Username" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default App;