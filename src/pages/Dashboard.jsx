import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Loading from '../components/layout/Loading';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout, getUserProfile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        await getUserProfile();
      } catch (err) {
        setError('Failed to fetch user data');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } finally {
        setLoading(false);
      }
    };
    
    fetchUserData();
  }, [navigate, getUserProfile]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Discover Your Next Favorite Book</h1>
        <button onClick={handleLogout} className="btn">Logout</button>
      </div>
      
      {error && <div className="alert alert-danger">{error}</div>}
      
      {user && (
        <div className="dashboard-content">
          <div className="user-profile">
            <h2>Your Profile</h2>
            <div className="profile-info">
              <div className="info-item">
                <span className="info-label">Name:</span>
                <span className="info-value">{user.name}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email:</span>
                <span className="info-value">{user.email}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Account Created:</span>
                <span className="info-value">
                  {new Date(user.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
          
          <div className="dashboard-card">
            <h3>Book Recommendations</h3>
            <p>Personalized book recommendations tailored to your preferences, powered by advanced AI.</p>
            <button className="btn btn-secondary">View Recommendations</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;