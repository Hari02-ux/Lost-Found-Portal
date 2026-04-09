import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      <div className="not-found-inner animate-fade-in-up">
        <div className="not-found-code">404</div>
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-message">
          Looks like this page got lost too. Let's get you back home.
        </p>
        <Link to="/" className="btn btn-primary">
          <Home size={16} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
