import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchBook() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(`${API_URL}/books/${id}`);

        if (!response.ok) {
          throw new Error('Book not found.');
        }

        const data = await response.json();
        setBook(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  if (loading) return <p>Loading book details...</p>;

  if (error) return <p className="error">{error}</p>;

  return (
    <div className="container">
      <Link to="/">← Back to Books</Link>

      <div className="detail-card">
        <h1>{book.title}</h1>

        <p><strong>Author:</strong> {book.author}</p>

        <p><strong>ISBN:</strong> {book.isbn || 'Not provided'}</p>

        <p>
          <strong>Genre:</strong>{' '}
          {book.genre?.name || 'Uncategorized'}
        </p>

        <p><strong>Total Copies:</strong> {book.totalCopies}</p>

        <p>
          <strong>Description:</strong>{' '}
          {book.description || 'No description available.'}
        </p>
      </div>
    </div>
  );
}

export default BookDetail;