import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Plus, LogOut, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import './Navbar.css';

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">
            <MapPin size={18} />
          </div>
          <span className="brand-text">
            Lost<span className="brand-accent">&</span>Found
          </span>
        </Link>

        <div className="navbar-links">
          <Link
            to="/"
            className={`nav-link ${pathname === '/' ? 'active' : ''}`}
          >
            Browse Items
          </Link>
          {user && (
            <Link to="/add" className="btn btn-primary nav-cta">
              <Plus size={16} />
              Report Item
            </Link>
          )}
          <div className="navbar-auth">
            {user ? (
              <>
                <span className="user-info">
                  <User size={14} />
                  {user.fullName}
                </span>
                <button onClick={handleLogout} className="btn btn-ghost nav-btn">
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-ghost nav-btn">
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-primary nav-btn">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
