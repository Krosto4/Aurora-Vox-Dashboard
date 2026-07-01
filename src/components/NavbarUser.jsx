import { Link } from 'react-router-dom';

export default function NavbarUser() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-purple">
      <div className="container">
        <Link to="/" className="navbar-brand text-purple font-monospace">
          AURORA VOX
        </Link>
        <div className="navbar-nav ms-auto">
          <Link to="/user-dashboard" className="nav-link btn btn-outline-purple me-2 px-3 text-white">
            User Control
          </Link>
          <Link to="/engineer-dashboard" className="nav-link btn btn-outline-cyan px-3 text-white">
            Engineer Core
          </Link>
        </div>
      </div>
    </nav>
  );
}