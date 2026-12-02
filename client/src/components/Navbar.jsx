import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { readingList } = useReadingList();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Library System
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>

        <Link to="/spaces">
          Book a Space
        </Link>

        <span className="reading-count">
          Reading List ({readingList.length})
        </span>
      </div>
    </nav>
  );
}

export default Navbar;