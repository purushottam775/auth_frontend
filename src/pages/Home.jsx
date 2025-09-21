import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Secure Authentication System</h1>
        <p>A modern, secure, and user-friendly authentication solution for your applications</p>
        <div className="hero-buttons">
          <Link to="/login" className="btn">Login</Link>
          <Link to="/register" className="btn btn-secondary">Register</Link>
        </div>
      </div>
      
      <div className="features-section">
        <div className="feature">
          <h3>Secure Authentication</h3>
          <p>Industry-standard security protocols to keep your data safe</p>
        </div>
        <div className="feature">
          <h3>Email Verification</h3>
          <p>Verify user identities with our robust email verification system</p>
        </div>
        <div className="feature">
          <h3>Password Recovery</h3>
          <p>Easy and secure password reset functionality for users</p>
        </div>
      </div>
    </div>
  );
};

export default Home;